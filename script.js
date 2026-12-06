/*
 * Daily Press — official publisher links only.
 * GitHub Pages is static hosting: it cannot securely fetch PDFs from publisher
 * servers or bypass their login, subscription, CORS, or iframe restrictions.
 */
const PAPERS = {
  ahmedabad: {
    name: "Ahmedabad Mirror",
    description: "Latest available Ahmedabad edition",
    url: "https://epaper.ahmedabadmirror.com/"
  },
  divya: {
    name: "Divya Bhaskar",
    description: "Choose your city edition and date on the publisher's e-paper site",
    url: "https://epaper.divyabhaskar.co.in/"
  },
  gujarat: {
    name: "Gujarat Samachar",
    description: "Choose your edition and date on the publisher's e-paper site",
    url: "https://epaper.gujaratsamachar.com/"
  },
  indian: {
    name: "The Indian Express",
    description: "Latest available e-paper edition",
    url: "https://pdf.indianexpress.com/ieepaper/"
  }
};

const cards = [...document.querySelectorAll(".paper-card")];
const frame = document.getElementById("paperFrame");
const placeholder = document.querySelector(".viewer-placeholder");
const title = document.getElementById("readerTitle");
const description = document.getElementById("readerDescription");
const status = document.getElementById("viewerStatus");
const openButton = document.getElementById("openExternal");
const placeholderOpen = document.getElementById("placeholderOpen");
let selectedKey = "ahmedabad";

function selectPaper(key) {
  const paper = PAPERS[key];
  if (!paper) return;
  selectedKey = key;
  cards.forEach(card => card.classList.toggle("selected", card.dataset.paper === key));
  title.textContent = paper.name;
  description.textContent = paper.description;
  status.textContent = "Trying publisher reader…";
  frame.classList.remove("visible");
  placeholder.style.display = "flex";
  placeholder.querySelector("h3").textContent = "Opening " + paper.name;
  placeholder.querySelector("p").textContent = "If embedding is permitted by the publisher, the edition will appear here.";
  openButton.onclick = () => window.open(paper.url, "_blank", "noopener,noreferrer");
  placeholderOpen.onclick = () => window.open(paper.url, "_blank", "noopener,noreferrer");
  frame.src = paper.url;
  try { localStorage.setItem("dailyPressLastPaper", key); } catch (_) {}
}
cards.forEach(card => card.addEventListener("click", () => selectPaper(card.dataset.paper)));

frame.addEventListener("load", () => {
  // Cross-origin policy prevents reliably checking whether a publisher's
  // actual e-paper content rendered. Keep the external-reader fallback visible.
  status.textContent = "Publisher page requested · use Open publisher reader if blank";
  placeholder.style.display = "none";
  frame.classList.add("visible");
});
frame.addEventListener("error", () => {
  status.textContent = "Embedding unavailable · open publisher reader";
  placeholder.style.display = "flex";
  frame.classList.remove("visible");
});
document.getElementById("reloadFrame").addEventListener("click", () => {
  const paper = PAPERS[selectedKey];
  status.textContent = "Reloading publisher…";
  frame.src = paper.url;
});
document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const dark = document.body.classList.contains("dark");
  document.getElementById("themeToggle").textContent = dark ? "☀" : "☾";
  try { localStorage.setItem("dailyPressTheme", dark ? "dark" : "light"); } catch (_) {}
});
function updateDate() {
  const now = new Date();
  document.getElementById("today").textContent = new Intl.DateTimeFormat("en-IN", {
    weekday: "short", day: "2-digit", month: "short", year: "numeric"
  }).format(now);
}
updateDate();
try {
  if (localStorage.getItem("dailyPressTheme") === "dark") {
    document.body.classList.add("dark");
    document.getElementById("themeToggle").textContent = "☀";
  }
  const last = localStorage.getItem("dailyPressLastPaper");
  if (last && PAPERS[last]) selectedKey = last;
} catch (_) {}
selectPaper(selectedKey);
