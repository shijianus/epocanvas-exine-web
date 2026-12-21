#!/usr/bin/env python3
"""Compatibility entry for the checked final-build/manifest workflow.

The former recorder labeled all cross-builds NATIVE-VERIFIED and could reuse
an unrelated PTY report. Always use exact-source verification before publishing
artifact qualification. Accepts the verify_release.py --go/--port arguments.
"""
from pathlib import Path
import runpy

runpy.run_path(str(Path(__file__).resolve().parent / "tests/verify_release.py"), run_name="__main__")
