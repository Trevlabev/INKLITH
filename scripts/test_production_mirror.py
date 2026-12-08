import unittest
from production_mirror import *

class MirrorPolicy(unittest.TestCase):
    def setUp(self):
        self.source = {CONFIG: ("100644", "staging"), STAGING_TEST: ("100644", "test"), ROOTS[0]+"/app.mjs": ("100644","app"), ROOTS[1]+"/runtime.mjs": ("100644","runtime")}
        self.config = ("100644", CONFIG_BLOB)
    def test_exact_projection(self):
        want = expected(self.source, self.config)
        self.assertEqual(want[CONFIG], self.config)
        self.assertNotIn(STAGING_TEST, want)
        self.assertEqual(want[ROOTS[0]+"/app.mjs"], ("100644","app"))
        verify_mirror({**want, MARKER: ("100644","marker")}, want)
    def test_drift_and_config_refused(self):
        want = expected(self.source, self.config)
        with self.assertRaises(RuntimeError):
            expected(self.source, ("100644","changed"))
        with self.assertRaises(RuntimeError):
            verify_mirror({**want, MARKER: ("100644","marker"), ROOTS[0]+"/extra.mjs": ("100644","extra")}, want)
        with self.assertRaises(RuntimeError):
            verify_mirror(want, want)
        with self.assertRaises(RuntimeError):
            expected({**self.source, MARKER: ("100644","wrong")}, self.config)
    def test_scope(self):
        check_scope([ROOTS[0]+"/app.mjs",MARKER])
        for p in [CONFIG,".github/workflows/quality.yml","assets/logo.png"]:
            with self.assertRaises(RuntimeError):
                check_scope([p])
        with self.assertRaises(ValueError):
            sha("not-a-commit")

    def test_staged_exact_blobs_allow_existing_whitespace(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = pathlib.Path(tmp)
            git(root, "init", "-q")
            git(root, "config", "user.name", "Test")
            git(root, "config", "user.email", "test@example.invalid")
            git(root, "commit", "--allow-empty", "-m", "baseline")
            path = ROOTS[0] + "/approved.mjs"
            (root / path).parent.mkdir(parents=True, exist_ok=True)
            (root / path).write_bytes(b"export const approved = 1;  \n")
            (root / MARKER).write_text("{}\n")
            git(root, "add", "-A")
            actual = tree(root, git(root, "write-tree"))
            want = {p: record for p, record in actual.items() if p != MARKER}
            # Reproduce the old gate's actual failure on approved trailing whitespace.
            self.assertEqual(subprocess.run(["git", "-C", str(root), "diff", "--cached", "--check"], capture_output=True).returncode, 2)
            self.assertEqual(set(validate_staged_release(root, want)), {path, MARKER})
            self.assertEqual((root / path).read_bytes(), b"export const approved = 1;  \n")
            (root / path).write_bytes(b"export const approved = 2;\n")
            git(root, "add", "-A")
            with self.assertRaises(RuntimeError):
                validate_staged_release(root, want)

if __name__ == "__main__":
    unittest.main()
