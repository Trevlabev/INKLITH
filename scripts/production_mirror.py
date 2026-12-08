"""One-way, fail-closed INKLITH release synchronization. Only run after quality."""
import json
import pathlib
import re
import subprocess
import sys
import tempfile

ROOTS = ("studio/vector-forge", "studio/asset-core", "studio/inklith")
CONFIG = "studio/vector-forge/worker/wrangler.toml"
STAGING_TEST = "studio/vector-forge/tests/staging-boundary.test.mjs"
MARKER = "studio/vector-forge/PRODUCTION-MIRROR.json"
BASELINE = "10bb4375752b6c672645fe7e2875e7d82bd3a1a5"
CONFIG_BLOB = "37ea358a1d5b4c9062a07a085a18bebb735b5796"
SOURCE_REPO = "Trevlabev/INKLITH"
DEST_REPO = "Trevlabev/GreenKappa-Labs"
BRANCH = "feature/vector-forge-studio"

def git(root, *args, binary=False):
    data = subprocess.check_output(["git", "-C", str(root), *args])
    return data if binary else data.decode().strip()

def sha(value):
    if not re.fullmatch(r"[0-9a-f]{40}", value):
        raise ValueError("Invalid commit SHA")
    return value

def tree(root, ref):
    result = {}
    for item in git(root, "ls-tree", "-r", "-z", ref, "--", *ROOTS, binary=True).split(b"\0"):
        if not item:
            continue
        meta, name = item.split(b"\t", 1)
        mode, kind, digest = meta.decode().split()
        if kind != "blob" or mode not in ("100644", "100755"):
            raise RuntimeError("Unexpected nonregular tracked file in release scope")
        result[name.decode()] = (mode, digest)
    return result

def expected(source_tree, config_record):
    if CONFIG not in source_tree or STAGING_TEST not in source_tree or MARKER in source_tree:
        raise RuntimeError("Canonical isolation contract changed; review mirror policy")
    if config_record != ("100644", CONFIG_BLOB):
        raise RuntimeError("Production configuration changed; review before syncing")
    result = dict(source_tree)
    result[CONFIG] = config_record
    result.pop(STAGING_TEST)
    return result

def verify_mirror(actual, want):
    actual = dict(actual)
    if MARKER not in actual:
        raise RuntimeError("Mirror provenance missing")
    actual.pop(MARKER)
    if actual != want:
        changed = sorted(k for k in set(actual) | set(want) if actual.get(k) != want.get(k))
        raise RuntimeError("Mirror content mismatch: " + ", ".join(changed[:20]))

def check_scope(paths):
    if any(not any(p.startswith(root + "/") for root in ROOTS) or p == CONFIG for p in paths):
        raise RuntimeError("Unexpected staged path outside release scope or protected configuration")

def validate_staged_release(target, want):
    """Validate the approved bytes and protected scope, not their formatting."""
    changed = git(target, "diff", "--cached", "--name-only", "-z", binary=True).decode().split("\0")
    paths = [p for p in changed if p]
    check_scope(paths)
    verify_mirror(tree(target, git(target, "write-tree")), want)
    # A mirror must preserve exact approved blobs. Legacy trailing whitespace
    # is not a release failure, and must never be silently rewritten here.
    return paths

def origin_is(root, repo):
    url = git(root, "remote", "get-url", "origin")
    # Never print remote URLs (a misconfigured remote could contain credentials).
    return url in (f"https://github.com/{repo}", f"https://github.com/{repo}.git", f"git@github.com:{repo}.git")

def main(source, target, revision):
    revision = sha(revision)
    if not origin_is(source, SOURCE_REPO) or not origin_is(target, DEST_REPO):
        raise RuntimeError("Unexpected source or target origin")
    if git(source, "rev-parse", "HEAD") != revision:
        raise RuntimeError("Source checkout differs from approved revision")
    if git(target, "status", "--porcelain", "--untracked-files=all"):
        raise RuntimeError("Production checkout is not clean")
    head = sha(git(target, "rev-parse", "HEAD"))
    old = tree(target, head)
    config = old.get(CONFIG)
    want = expected(tree(source, revision), config)
    if head != BASELINE:
        marker = json.loads(git(target, "show", f"{head}:{MARKER}"))
        previous = sha(marker["canonicalCommit"])
        if marker["canonicalRepository"] != SOURCE_REPO or git(target, "log", "-1", "--format=%s") != "INKLITH release mirror: " + previous:
            raise RuntimeError("Production branch has non-mirror changes; reconcile manually")
        subprocess.run(["git", "-C", str(source), "merge-base", "--is-ancestor", previous, revision], check=True)
        verify_mirror(old, expected(tree(source, previous), config))
    # Export only committed source files, never working-tree assets or credentials.
    with tempfile.TemporaryDirectory() as tmp:
        archive = pathlib.Path(tmp) / "source.tar"
        subprocess.run(["git", "-C", str(source), "archive", "--format=tar", "-o", str(archive), revision, *ROOTS], check=True)
        subprocess.run(["tar", "-xf", str(archive), "-C", tmp], check=True)
        for root in ROOTS:
            args = ["rsync", "-a", "--delete"]
            if root == ROOTS[0]:
                args += ["--exclude=/worker/wrangler.toml", "--exclude=/tests/staging-boundary.test.mjs"]
            subprocess.run(args + [str(pathlib.Path(tmp) / root) + "/", str(target / root) + "/"], check=True)
    if (target / STAGING_TEST).exists():
        raise RuntimeError("Unexpected staging-only test on production target")
    (target / MARKER).write_text(json.dumps({"format": 1, "canonicalRepository": SOURCE_REPO, "canonicalCommit": revision}, indent=2) + "\n")
    git(target, "add", "-A", "--", *ROOTS)
    changed = validate_staged_release(target, want)
    if not changed:
        print("Already synchronized:", head)
        return
    git(target, "config", "user.name", "GreenKappa Labs Release")
    git(target, "config", "user.email", "41898282+github-actions[bot]@users.noreply.github.com")
    git(target, "commit", "-m", "INKLITH release mirror: " + revision)
    # Reject stale source or destination heads, and never force-push.
    canonical_head = git(source, "ls-remote", "origin", "refs/heads/main").split()[0]
    if canonical_head != revision:
        raise RuntimeError("Superseded source revision; newer main run must publish")
    remote_head = git(target, "ls-remote", "origin", "refs/heads/" + BRANCH).split()[0]
    if remote_head != head:
        raise RuntimeError("Production head advanced; refusing overwrite")
    git(target, "push", "origin", "HEAD:refs/heads/" + BRANCH)
    print("Synchronized canonical", revision, "to production", git(target, "rev-parse", "HEAD"))

if __name__ == "__main__":
    if len(sys.argv) != 4:
        raise SystemExit("Usage: production_mirror.py CANONICAL PRODUCTION APPROVED_SHA")
    main(pathlib.Path(sys.argv[1]).resolve(), pathlib.Path(sys.argv[2]).resolve(), sys.argv[3])
