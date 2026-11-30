const formPage = document.getElementById("formPage");
const routesPage = document.getElementById("routesPage");
const regulationForm = document.getElementById("regulationForm");
const routeList = document.getElementById("routeList");
const addRouteBtn = document.getElementById("addRouteBtn");
const topAddRouteBtn = document.getElementById("topAddRouteBtn");
const viewRoutesBtn = document.getElementById("viewRoutesBtn");
const routeCountBadge = document.getElementById("routeCountBadge");
const errorMsg = document.getElementById("errorMsg");

s
const confirmModal = document.getElementById("confirmModal");
const confirmModalText = document.getElementById("confirmModalText");
const cancelRemoveBtn = document.getElementById("cancelRemoveBtn");
const confirmRemoveBtn = document.getElementById("confirmRemoveBtn");

let activeRoutes = JSON.parse(localStorage.getItem("activeRoutes")) || [];
let pendingDeleteIndex = null;

function updateRouteCount() {
  routeCountBadge.textContent = activeRoutes.length;
}

function showRoutesPage() {
  formPage.classList.add("hidden");
  routesPage.classList.remove("hidden");
  addRouteBtn.classList.remove("hidden");
  renderRoutes();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showFormPage() {
  routesPage.classList.add("hidden");
  addRouteBtn.classList.add("hidden");
  formPage.classList.remove("hidden");
  regulationForm.reset();
  errorMsg.style.display = "none";
  updateRouteCount();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function promptDeleteRoute(index) {
  pendingDeleteIndex = index;
  const route = activeRoutes[index];
  confirmModalText.innerHTML = `Are you sure you want to remove <strong>${route.drugName}</strong> (${route.routeStart} &rarr; ${route.routeEnd})?`;
  confirmModal.classList.remove("hidden");
}

function closeConfirmModal() {
  pendingDeleteIndex = null;
  confirmModal.classList.add("hidden");
}

confirmRemoveBtn.addEventListener("click", function () {
  if (pendingDeleteIndex !== null) {
    activeRoutes.splice(pendingDeleteIndex, 1);
    localStorage.setItem("activeRoutes", JSON.stringify(activeRoutes));
    updateRouteCount();
    renderRoutes();
  }
  closeConfirmModal();
});

cancelRemoveBtn.addEventListener("click", closeConfirmModal);


confirmModal.addEventListener("click", function (e) {
  if (e.target === confirmModal) {
    closeConfirmModal();
  }
});

function renderRoutes() {
  routeList.innerHTML = "";
  updateRouteCount();

  if (activeRoutes.length === 0) {
    routeList.innerHTML = `
      <div class="empty-state">
        No active routes yet.<br>Click <strong>+ Add Route</strong> above or the <strong>+</strong> button below to create one.
      </div>
    `;
    return;
  }

  activeRoutes.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "route-item";
    card.innerHTML = `
      <div class="route-top">
        <div class="drug-title-group">
          <span class="drug-title">${item.drugName}</span>
          <span class="status-pill">Active Transit</span>
        </div>
        <button type="button" class="delete-btn" onclick="promptDeleteRoute(${index})">Remove</button>
      </div>

      <div class="route-metrics">
        <div class="metric-box">
          <div class="metric-label">Required Temp Range</div>
          <div class="metric-value temp">${item.minTemp}°C &ndash; ${item.maxTemp}°C</div>
        </div>

        <div class="metric-box">
          <div class="metric-label">Transport Mode</div>
          <div class="metric-value">${item.transportType}</div>
        </div>

        <div class="metric-box">
          <div class="metric-label">Route Corridor</div>
          <div class="metric-value">${item.routeStart} <span class="route-arrow">&rarr;</span> ${item.routeEnd}</div>
        </div>
      </div>
    `;
    routeList.prepend(card);
  });
}

regulationForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const drugName = document.getElementById("drugName").value.trim();
  const minTemp = parseFloat(document.getElementById("minTemp").value);
  const maxTemp = parseFloat(document.getElementById("maxTemp").value);
  const transportType = document.getElementById("transportType").value;
  const routeStart = document.getElementById("routeStart").value.trim();
  const routeEnd = document.getElementById("routeEnd").value.trim();

  if (minTemp >= maxTemp) {
    errorMsg.style.display = "block";
    return;
  }

  errorMsg.style.display = "none";

  activeRoutes.push({
    drugName,
    minTemp,
    maxTemp,
    transportType,
    routeStart,
    routeEnd
  });

  localStorage.setItem("activeRoutes", JSON.stringify(activeRoutes));
  showRoutesPage();
});


addRouteBtn.addEventListener("click", showFormPage);
topAddRouteBtn.addEventListener("click", showFormPage);
viewRoutesBtn.addEventListener("click", showRoutesPage);


renderRoutes();
