(() => {
  "use strict";
  const panel = document.querySelector(".document-panel");
  if (panel) {
    const stem = panel.dataset.documentStem;
    const preview = document.querySelector("#document-preview");
    const state = document.querySelector("#document-state");
    const open = document.querySelector("#pdf-open");
    const pdf = document.querySelector("#pdf-download");
    const word = document.querySelector("#word-download");
    const show = (link, url) => { link.href = url; link.hidden = false; };
    const exists = async (name) => {
      try {
        const response = await fetch(name, {method:"HEAD",cache:"no-store"});
        return {available: response.ok && !/text\/html/i.test(response.headers.get("content-type") || ""), unknown: false};
      } catch (_) { return {available:false,unknown:true}; }
    };
    const renderPdf = () => {
      show(open,stem+".pdf"); show(pdf,stem+".pdf");
      const frame = document.createElement("iframe");
      frame.title = "PDF document"; frame.src = stem+".pdf";
      frame.loading = "lazy"; frame.className = "pdf-frame";
      preview.className = "document-loaded"; preview.replaceChildren(frame);
    };
    if (location.protocol === "file:") {
      state.textContent = "Local preview — document availability is checked on the published site.";
      show(open,stem+".pdf"); show(pdf,stem+".pdf"); show(word,stem+".docx");
      preview.innerHTML = "<h2>Local document preview</h2><p>For reliable automatic file detection, open this website through GitHub Pages or a local web server. The links above work when the corresponding files exist.</p>";
    } else {
      Promise.all([exists(stem+".pdf"),exists(stem+".docx")]).then(([p,w]) => {
        if (p.available) renderPdf();
        if (w.available) show(word,stem+".docx");
        state.textContent = p.available ? "PDF available • Follow the review status in the document" : w.available ? "Word available • PDF not yet uploaded" : p.unknown || w.unknown ? "Could not check document availability" : "No document published yet";
        if (!p.available) {
          preview.replaceChildren();
          const h = document.createElement("h2"); h.textContent = p.unknown ? "Preview unavailable" : "PDF not uploaded yet";
          const text = document.createElement("p");
          text.textContent = w.available ? "Download the Word document above. Upload a PDF to enable the reader." : p.unknown ? "Check the connection or try the PDF link below if the file exists." : "Upload a reviewed PDF using the exact filename shown under Update this document.";
          preview.append(h,text);
          if (p.unknown) show(open,stem+".pdf");
        }
      });
    }
  }
  const mount = document.querySelector("#discussion-mount");
  if (!mount) return;
  const cfg = window.HUB_DISCUSSIONS || {};
  const isRepo = value => /^[\w.-]+\/[\w.-]+$/.test(value || "");
  const host = location.hostname;
  const repoFromUrl = host.endsWith(".github.io") && location.pathname.split("/")[1] ? host.slice(0,-10)+"/"+location.pathname.split("/")[1] : "";
  const repository = isRepo(cfg.repo) ? cfg.repo : repoFromUrl;
  const status = document.querySelector("#discussion-status");
  const fallback = document.querySelector("#discussion-fallback");
  if (isRepo(repository)) {
    fallback.href = "https://github.com/"+repository+"/discussions";
    fallback.target = "_blank"; fallback.rel = "noopener"; fallback.hidden = false;
  }
  if (!isRepo(cfg.repo) || !cfg.repoId || !cfg.category || !cfg.categoryId) {
    status.textContent = "Embedded comments are not enabled yet. When GitHub Discussions is enabled, use the link below; the maintainer can configure embedded comments once in assets/discussion-config.js.";
    return;
  }
  status.textContent = "Loading comments…";
  const script = document.createElement("script");
  script.src = "https://giscus.app/client.js";
  const data = {
    repo: cfg.repo, "repo-id":cfg.repoId, category:cfg.category,
    "category-id":cfg.categoryId, mapping:"specific", term:mount.dataset.topic,
    strict:"1", "reactions-enabled":"1", "emit-metadata":"0",
    "input-position":"top", theme:"light", lang:"en", loading:"lazy"
  };
  for (const [key,value] of Object.entries(data)) script.setAttribute("data-"+key,value);
  script.crossOrigin = "anonymous"; script.async = true;
  script.onload = () => { status.hidden = true; };
  script.onerror = () => { status.textContent = "Embedded comments could not load. Use GitHub Discussions instead."; };
  mount.append(script);
})();
