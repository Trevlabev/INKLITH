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

if __name__ == "__main__":
    unittest.main()
