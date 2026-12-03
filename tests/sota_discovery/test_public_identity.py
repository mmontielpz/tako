"""Active-surface public identity and version-parity regression guard for TAKO."""

from __future__ import annotations

import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]


class TakoPublicIdentityTest(unittest.TestCase):
    def test_version_parity_across_pyproject_readme_citation_and_security(self) -> None:
        pyproject = (ROOT / "pyproject.toml").read_text(encoding="utf-8")
        m = re.search(r'^version = "([^"]+)"', pyproject, re.MULTILINE)
        self.assertIsNotNone(m, "version missing in pyproject.toml")
        version = m.group(1)

        readme = (ROOT / "README.md").read_text(encoding="utf-8")
        citation = (ROOT / "CITATION.cff").read_text(encoding="utf-8")
        security = (ROOT / "SECURITY.md").read_text(encoding="utf-8")

        self.assertIn(f"v{version}", readme)
        self.assertIn(f"tako_researcher_preview-{version}-py3-none-any.whl", readme)
        self.assertIn(f'version: "{version}"', citation)
        self.assertIn(version, security)
        self.assertIn("https://mmontielpz.github.io/tako/", readme)
        self.assertIn("https://mmontielpz.github.io/tako/", citation)

    def test_no_stale_010a2_wheel_in_primary_readme_install(self) -> None:
        readme = (ROOT / "README.md").read_text(encoding="utf-8")
        self.assertNotIn("tako_researcher_preview-0.1.0a2-py3-none-any.whl", readme)
        self.assertNotIn("AI-SDLC Lite", readme)


if __name__ == "__main__":
    unittest.main()
