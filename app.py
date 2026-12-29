"""Launch SOM Studio V3 from the repository's original Streamlit entry point."""
from pathlib import Path
from runpy import run_path

run_path(str(Path(__file__).resolve().parent / "studio" / "streamlit_app.py"), run_name="__main__")
