const menu = document.querySelector("#menu");
const toggle = document.querySelector(".toggle");
toggle.onclick = () => {
  menu.showModal();
  toggle.setAttribute("aria-expanded", "true");
};
menu.querySelector(".close").onclick = () => menu.close();
menu.addEventListener("close", () => {
  toggle.setAttribute("aria-expanded", "false");
  toggle.focus();
});
menu.addEventListener("keydown", (e) => {
  const links = [...menu.querySelectorAll("button,a")];
  if (
    e.key === "Tab" &&
    ((e.shiftKey && document.activeElement === links[0]) ||
      (!e.shiftKey && document.activeElement === links.at(-1)))
  ) {
    e.preventDefault();
    (e.shiftKey ? links.at(-1) : links[0]).focus();
  }
});
const float = document.querySelector(".float");
const hero = document.querySelector(".hero");
const contact = document.querySelector(".closing .primary");
function update() {
  const past = hero.getBoundingClientRect().bottom <= 0;
  const rect = contact.getBoundingClientRect();
  document.querySelector("header").classList.toggle("past-hero", past);
  float.hidden = float.inert =
    !past || (rect.top < innerHeight && rect.bottom > 0);
}
new IntersectionObserver(update).observe(hero);
new IntersectionObserver(update).observe(contact);
const observer = new IntersectionObserver((entries) =>
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("reached");
  }),
);
document.querySelectorAll(".step").forEach((el) => observer.observe(el));
