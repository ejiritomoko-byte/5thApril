const ranges = window.STUDY_APP_DATA.ranges;
const stack = document.querySelector("#rangeStack");
const readyCount = document.querySelector("#readyCount");
const filterButtons = document.querySelectorAll(".filter-btn");

const readyItems = ranges.flatMap((range) => range.items).filter((item) => item.status === "ready");
readyCount.textContent = `${readyItems.length} apps`;

function renderRanges(filter = "all") {
  stack.innerHTML = ranges.map((range) => {
    const items = range.items.filter((item) => filter === "all" || item.status === filter);
    if (!items.length) return "";

    return `
      <section class="card range-card">
        <div class="card-head">
          <div>
            <h2>${range.title}</h2>
            <p>${range.description}</p>
          </div>
          <span class="pill">${items.length} items</span>
        </div>
        <div class="nav-grid">
          ${items.map(renderCard).join("")}
        </div>
      </section>
    `;
  }).join("");
}

function renderCard(item) {
  const labels = { text: "テキスト", practice: "演習", app: "アプリ" };
  const label = labels[item.type] || "教材";
  const isReady = item.status === "ready";
  const statusText = isReady ? "開く" : "準備中";
  const href = item.href || `lesson.html?id=${encodeURIComponent(item.id)}`;
  const className = isReady ? "nav-card" : "nav-card disabled-card";
  const tagClass = isReady ? "mini-tag" : "mini-tag soon";

  if (!isReady) {
    return `
      <article class="${className}" aria-disabled="true">
        <div class="nav-kicker">${item.topic} / ${label}</div>
        <div class="nav-title">${item.title}</div>
        <div class="nav-desc">${item.subtitle}</div>
        <div class="${tagClass}">${statusText}</div>
      </article>
    `;
  }

  return `
    <a class="${className}" href="${href}">
      <div class="nav-kicker">${item.topic} / ${label}</div>
      <div class="nav-title">${item.title}</div>
      <div class="nav-desc">${item.subtitle}</div>
      <div class="${tagClass}">${statusText} / ${item.minutes}</div>
    </a>
  `;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderRanges(button.dataset.filter);
  });
});

renderRanges();
