// Visitor stats through GoatCounter (no cookies). Put the site code from
// https://<code>.goatcounter.com here; while it is empty nothing is loaded.
const SITE_CODE = "samyak12k";

export function track(name) {
  window.goatcounter?.count?.({ path: name, title: name, event: true });
}

export function initAnalytics() {
  if (!SITE_CODE) return;

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://gc.zgo.at/count.js";
  script.dataset.goatcounter = `https://${SITE_CODE}.goatcounter.com/count`;
  document.head.append(script);

  document.addEventListener("click", (e) => {
    if (e.target.closest('a[href$="resume.pdf"]')) track("resume-download");
  });
}
