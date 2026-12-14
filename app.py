"""Cruces Custom Detailing client demo, adapted for Streamlit Community Cloud."""
from base64 import b64encode
from pathlib import Path
import streamlit as st

st.set_page_config(page_title="Cruces Custom Detailing | Website Concept", page_icon="✨", layout="wide", initial_sidebar_state="collapsed")
st.set_option("client.toolbarMode", "minimal")

def embed_page():
    root = Path(__file__).resolve().parent / "dist"
    html = (root / "index.html").read_text(encoding="utf-8")
    css = (root / "style.css").read_text(encoding="utf-8")
    script = (root / "app.js").read_text(encoding="utf-8")
    # srcdoc anchors otherwise resolve against the parent Streamlit URL.
    script += """
    document.addEventListener('click', event => {
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      event.preventDefault();
      const id = link.getAttribute('href').slice(1);
      const destination = document.getElementById(id);
      if (destination) destination.scrollIntoView({block: 'start'});
      else if (!id) window.scrollTo({top: 0});
    });
    """
    html = html.replace("Private website concept", "Website concept").replace("Private design concept", "Design concept")
    for asset in ("hero.webp", "before.webp", "after.webp"):
        uri = "data:image/webp;base64," + b64encode((root / "assets" / asset).read_bytes()).decode("ascii")
        css = css.replace("assets/" + asset, uri)
    return html.replace('<link rel="stylesheet" href="style.css">', "<style>" + css + "</style>").replace('<script src="app.js" defer></script>', "").replace("</body>", "<script>" + script + "</script></body>")

st.html("""
<style>
[data-testid="stHeader"]{height:0!important;background:transparent!important}
[data-testid="stToolbar"]{display:none!important}
.stMainBlockContainer{max-width:none!important;padding:0!important}
[data-testid="stVerticalBlock"]{gap:0!important}
[data-testid="stIFrame"],[data-testid="stIframe"]{width:100%!important;height:100dvh!important;border:none!important;display:block}
</style>
""")
st.iframe(embed_page(), height=900, alt="Cruces Custom Detailing website concept")
