document.addEventListener("DOMContentLoaded", () => {
  renderIndexPage();
});

function renderIndexPage() {
  const arabicAlphabet = [
    "ا",
    "ب",
    "ت",
    "ث",
    "ج",
    "ح",
    "خ",
    "د",
    "ذ",
    "ر",
    "ز",
    "س",
    "ش",
    "ص",
    "ض",
    "ط",
    "ظ",
    "ع",
    "غ",
    "ف",
    "ق",
    "ك",
    "ل",
    "م",
    "ن",
    "ه",
    "و",
    "ي",
    "ء",
  ];

  function shuffleArray(array) {
    let arr = [...array];

    for (let i = arr.length - 1; i > 0; i--) {
      let j = Math.floor(Math.random() * (i + 1));

      [arr[i], arr[j]] = [arr[j], arr[i]];
    }

    return arr;
  }

  function saveOrder(list) {
    localStorage.setItem("alphapet", JSON.stringify(list));
  }

  function loadOrder() {
    const raw = JSON.parse(localStorage.getItem("alphapet"));
    if (!raw) return null;

    if (Array.isArray(raw) && raw.length === arabicAlphabet.length) {
      return raw;
    }
  }

  function renderGrid(list) {
    const container = document.querySelector(".image-container");
    container.innerHTML = "";

    list.forEach((letter) => {
      let html = `
            <div class="letter-cell">${letter}</div>
        `;

      container.innerHTML += html;
    });
  }

  function applySavedThemeOrDefault() {
    const saved = localStorage.getItem("theme");
    document.body.classList.toggle("dark", saved === "dark");

    document.querySelector(".js-change-color").textContent =
      saved === "dark"
        ? "الوضع الفاتح (Light Mode)"
        : "الوضع الداكن (Dark Mode)";
  }

  applySavedThemeOrDefault();
  const saveOrderRend = loadOrder();
  renderGrid(saveOrderRend ?? arabicAlphabet);

  document.querySelector(".js-button-random").addEventListener("click", () => {
    const shuffled = shuffleArray(arabicAlphabet);
    saveOrder(shuffled);
    renderGrid(shuffled);
  });

  document
    .querySelector(".js-button-original")
    .addEventListener("click", () => {
      saveOrder(arabicAlphabet);
      renderGrid(arabicAlphabet);
    });

  document.querySelector(".js-change-color").addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark");

    localStorage.setItem("theme", isDark ? "dark" : "light");

    document.querySelector(".js-change-color").textContent = isDark
      ? "الوضع الفاتح (Light Mode)"
      : "الوضع الداكن (Dark Mode)";
  });
}
