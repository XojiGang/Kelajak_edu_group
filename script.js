// Narxlarni shu ro‘yxatdan o‘zgartiring: [nomi, narxi, turi, daraja]
const courses = [
  ["Ingliz tili", 200000, "til", "Boshlang‘ich"],
  ["Frontend Web", 240000, "it", "Boshlang‘ich"],
  ["Koreys tili", 240000, "til"],
  ["Xitoy tili", 300000, "til"],
  ["Rus tili", 240000, "til"],
  ["Turk tili", 240000, "til", "Boshlang‘ich"],
  ["Nemis tili", 240000, "til", "Boshlang‘ich"],
  ["Tarix", 200000, "fan"],
  ["Huquq", 200000, "fan"],
  ["Matematika", 200000, "fan"],
  ["Kompyuter savodxonligi", 200000, "it"],
];
const $ = (s) => document.querySelector(s);
const money = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, " ") + " so‘m";
const list = $("#courses"),
  select = $("#select");

select.add(new Option("Kursni tanlang", ""));
courses.forEach(([name, price, type, level]) => {
  const li = document.createElement("li");
  li.dataset.type = type;
  li.innerHTML = `<div><b>${name}</b><small>${level || ""}</small></div>
    <a href="#yozilish">${money(price)}<span>Yozilish</span></a>`;
  li.querySelector("a").onclick = () => (select.value = name);
  list.append(li);
  select.add(new Option(`${name} (${money(price)})`, name));
});

document.querySelectorAll("[data-f]").forEach(
  (btn) =>
    (btn.onclick = () => {
      document
        .querySelectorAll("[data-f]")
        .forEach((b) => b.setAttribute("aria-pressed", b === btn));
      [...list.children].forEach(
        (li) =>
          (li.hidden =
            btn.dataset.f !== "all" && li.dataset.type !== btn.dataset.f),
      );
    }),
);

const menu = $("#menu"),
  nav = $("#nav");
const toggle = (open) => {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
};
menu.onclick = () => toggle(!nav.classList.contains("open"));
nav.onclick = (e) => {
  if (e.target.tagName === "A") toggle(false);
};

$("#form").onsubmit = (e) => {
  e.preventDefault();
  const d = new FormData(e.target);
  const text = `Assalomu alaykum! Kursga yozilmoqchiman.\nIsm: ${d.get("ism")}\nTelefon: ${d.get("tel")}\nKurs: ${d.get("kurs")}`;
  const out = $("#out"),
    status = $("#status");
  out.value = text;
  out.hidden = false;
  const copy = navigator.clipboard
    ? navigator.clipboard.writeText(text)
    : Promise.reject();
  copy.then(
    () =>
      (status.textContent =
        "Ariza nusxalandi. Uni Telegramga qo‘yib yuboring."),
    () => {
      status.textContent = "Quyidagi matnni nusxalab, Telegramga yuboring.";
      out.select();
    },
  );
  window.open("https://t.me/xoji_t", "_blank", "noopener");
};
