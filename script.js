// ===== THREE TABLES — interaction layer =====

const COUNTRY_LABEL = {
  pakistan: "Pakistan · Lahori & Karachi Kitchen",
  china: "China · Sichuan & Cantonese Wok",
  italy: "Italy · Roman & Tuscan Table"
};

function spiceMarkup(level){
  const total = 4;
  let out = "";
  for(let i=0; i<total; i++){
    out += `<span class="${i < level ? 'lit' : 'dim'}">🌶️</span>`;
  }
  return level === 0 ? `<span class="dim">no chili</span>` : out;
}

function renderDishes(country){
  const grid = document.getElementById(`grid-${country}`);
  if(!grid || grid.dataset.rendered) return; // render once, cache in DOM
  const dishes = DISHES[country];

  grid.innerHTML = dishes.map((d, i) => `
    <article class="dish-card" data-country="${country}" data-index="${i}" tabindex="0" role="button" aria-label="View details for ${d.name}">
      <div class="dish-img-wrap">
        <img src="${d.img}" alt="${d.name}" loading="lazy">
        <span class="dish-price-tag">${d.price}</span>
      </div>
      <div class="dish-body">
        <span class="dish-name">${d.name}</span>
        <span class="dish-native">${d.urdu}</span>
        <p class="dish-desc">${d.desc}</p>
        <div class="dish-spice">${spiceMarkup(d.spice)}</div>
      </div>
    </article>
  `).join("");

  grid.dataset.rendered = "true";
}

function openModal(country, index){
  const dish = DISHES[country][index];
  document.getElementById("modalImg").src = dish.img;
  document.getElementById("modalImg").alt = dish.name;
  document.getElementById("modalCountry").textContent = COUNTRY_LABEL[country];
  document.getElementById("modalName").textContent = `${dish.name}  ·  ${dish.urdu}`;
  document.getElementById("modalDesc").textContent = dish.desc;
  document.getElementById("modalSpice").innerHTML = spiceMarkup(dish.spice);
  document.getElementById("modalPrice").textContent = dish.price;

  const modal = document.getElementById("dishModal");
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal(){
  document.getElementById("dishModal").hidden = true;
  document.body.style.overflow = "";
}

function switchCountry(country){
  document.body.dataset.country = country;

  document.querySelectorAll(".stamp-btn").forEach(btn => {
    btn.setAttribute("aria-pressed", btn.dataset.country === country);
  });

  document.querySelectorAll(".menu-panel").forEach(panel => {
    panel.hidden = panel.dataset.panel !== country;
  });

  renderDishes(country);
}

document.addEventListener("DOMContentLoaded", () => {
  // initial render for default tab
  renderDishes("pakistan");

  // tab clicks
  document.querySelectorAll(".stamp-btn").forEach(btn => {
    btn.addEventListener("click", () => switchCountry(btn.dataset.country));
  });

  // dish card clicks + keyboard activation (event delegation)
  document.querySelectorAll(".dish-grid").forEach(grid => {
    grid.addEventListener("click", e => {
      const card = e.target.closest(".dish-card");
      if(!card) return;
      openModal(card.dataset.country, Number(card.dataset.index));
    });
    grid.addEventListener("keydown", e => {
      if(e.key !== "Enter" && e.key !== " ") return;
      const card = e.target.closest(".dish-card");
      if(!card) return;
      e.preventDefault();
      openModal(card.dataset.country, Number(card.dataset.index));
    });
  });

  // modal close
  document.getElementById("modalClose").addEventListener("click", closeModal);
  document.getElementById("dishModal").addEventListener("click", e => {
    if(e.target.id === "dishModal") closeModal();
  });
  document.addEventListener("keydown", e => {
    if(e.key === "Escape") closeModal();
  });
});
