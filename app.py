"""Cruces Custom Detailing client demo, adapted for Streamlit Community Cloud."""
from base64 import b64encode
from pathlib import Path
import streamlit as st

# Keep client preview files intact when the hosted demo is retired.
PUBLIC_PREVIEW_ENABLED = False

if not PUBLIC_PREVIEW_ENABLED:
    st.set_page_config(page_title="Preview unavailable", layout="centered")
    st.info("This preview is no longer available.")
    st.stop()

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
    for asset in (root / "assets").iterdir():
        path = "assets/" + asset.name
        if path not in html and path not in css:
            continue
        mime = "video/mp4" if asset.suffix == ".mp4" else "image/webp"
        data = f"data:{mime};base64," + b64encode(asset.read_bytes()).decode("ascii")
        html = html.replace(path, data)
        css = css.replace(path, data)
    return html.replace('<link rel="stylesheet" href="style.css">', "<style>" + css + "</style>").replace('<script src="app.js" defer></script>', "").replace("</body>", "<script>" + script + "</script></body>")

st.html("""
<style>
[data-testid="stHeader"]{height:0!important;background:transparent!important}
[data-testid="stToolbar"]{display:none!important}
.stMainBlockContainer{max-width:none!important;padding:0!important}
[data-testid="stVerticalBlock"]{gap:0!important}
/* The iframe lives inside Streamlit Cloud's own iframe. On iOS, dynamic
   viewport units in that nested context can undershoot the visible area.
   Fill the containing viewport instead, with one scrollable website frame. */
html,body,#root,[data-testid="stAppViewContainer"],[data-testid="stMain"]{
  height:100%!important;overflow:hidden!important;
}
[data-testid="stIFrame"],[data-testid="stIframe"]{
  position:fixed!important;inset:0!important;
  width:100%!important;height:100%!important;
  min-height:100%!important;max-height:none!important;
  border:0!important;margin:0!important;display:block!important;
  z-index:2;
}
</style>
""")
st.iframe(embed_page(), height=900, alt="Cruces Custom Detailing website concept")

