const menuButton = document.querySelector(".navbar-toggler");
const menu = document.getElementById("navbarNav");
menuButton.addEventListener("click", () => {
  const open = menu.classList.toggle("show");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.classList.toggle("collapsed", !open);
});

document.querySelectorAll("button.bibtex").forEach(button => {
  button.addEventListener("click", () => {
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    panel.hidden = !panel.hidden;
    panel.classList.toggle("open", !panel.hidden);
    button.setAttribute("aria-expanded", String(!panel.hidden));
  });
});

const progress = document.getElementById("progress");
const tocLinks = [...document.querySelectorAll("#toc-sidebar .toc-link")];
function updateScroll() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  progress.value = scrollable > 0 ? window.scrollY / scrollable * 100 : 0;
  const active = tocLinks.filter(link => {
    const heading = document.getElementById(link.hash.slice(1));
    return heading.getBoundingClientRect().top <= 100;
  }).pop() || tocLinks[0];
  tocLinks.forEach(link => link.classList.toggle("is-active-link", link === active));
}
window.addEventListener("scroll", updateScroll, {passive: true});
window.addEventListener("resize", updateScroll);
updateScroll();
