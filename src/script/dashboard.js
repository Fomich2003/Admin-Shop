import { fetchStatistics } from "../service/dashboard-service.js";
import verifyJwToken from "./verif-script.js";
import logout from "../utils/logout.js";
import { renderHeader } from "../ui/header.js";
import { renderNavigation } from "../ui/navigation.js";
import renderPageLoader from "../utils/renderPageLoader.js";
const config = [
  { id: "photoCount", label: "Галерея", link: "/src/pages/gallery.html", icon: "/src/icons/Galery.svg" },
  { id: "productCount", label: "Продукти", link: "/src/pages/products.html" , icon: "/src/icons/Product.svg"},
  { id: "orderCount", label: "Замовлення", link: "/src/pages/orders.html" , icon: "/src/icons/Orders.svg"},
  { id: "clientCount", label: "Клієнти", link: "/src/pages/clients.html" , icon: "/src/icons/Clients.svg"},
  { id: "commentCount", label: "Коментарі", link: "/src/pages/comments.html" , icon: "/src/icons/Comments.svg"},
  { id: "moderatorCount", label: "Модератори", link: "/src/pages/moderators.html" , icon: "/src/icons/Moderators.svg"},
];

verifyJwToken().then(moderator => {
  renderPage(moderator);
}).catch(() => {
  logout();
});

function renderPage(moderator) {
  renderPageLoader();
  renderHeader(moderator);
  renderNavigation(moderator);

  fetchStatistics().then(stats => {
    const container = document.querySelector(".dashboard-grid");
    container.innerHTML = ""; // Очистити перед вставкою
    console.log(stats)
    config.forEach(({ id, label, link, icon }) => {
      container.innerHTML += `
                <a class="card" id="${id}" href="${link}">
                                    <div class="icon">
                                        <img src="${icon}" alt="${label}">
                                    </div>
                                    <div class="count">${stats[id] ? stats[id] : 0}</div>
                                    <div class="label">${label}</div>
                                </a>
    `
    })
  })

  // data.forEach(({ id, label, count, link }) => {
  //   const card = document.createElement("div");
  //   card.id = id;
  //   card.className = "dashboard-card";
  //   card.tabIndex = 0;

  // card.innerHTML = `
  //   <div class="dashboard-count">${count}</div>
  //   <div class="dashboard-label">${label}</div>
  // `;


  // card.addEventListener("click", () => {
  //   window.location.href = link;
  // });

  // container.appendChild(card);
}


