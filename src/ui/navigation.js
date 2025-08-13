import logout from "../utils/logout.js"

let navItems = [
    {
      id: 1,
      label: "Дашборд",
      path: "/src/pages/dashboard.html",
      icon: "/src/icons/Dashboard.svg",
      roles: ["owner", "admin", "moderator"]
    },
    {
        id: 2,
        label: "Галерея",
        path: "/src/pages/gallery.html",
        icon: "/src/icons/Galery.svg",
        roles: ["owner", "admin", "moderator"]
      },
      {
        id: 3,
        label: "Продукти",
        path: "/src/pages/products.html",
        icon: "/src/icons/Product.svg",
        roles: ["owner", "admin", "moderator"]
      },
      {
        id: 4,
        label: "Замовлення",
        path: "/src/pages/orders.html",
        icon: "/src/icons/Orders.svg",
        roles: ["owner", "admin"]
      },    
      {
        id: 5,
        label: "Клієнти",
        path: "/src/pages/clients.html",
        icon: "/src/icons/Clients.svg",
        roles: ["owner", "admin"]
      },
      {
        id: 6,
        label: "Коментарі",
        path: "/src/pages/comments.html",
        icon: "/src/icons/Comments.svg",
        roles: ["owner", "admin", "moderator"]
      },
      {
        id: 7,
        label: "Модератори",
        path: "/src/pages/moderators.html",
        icon: "/src/icons/Moderators.svg",
        roles: ["owner"]
      },
]

function renderNavigation(moderator) {
    let sidebarNav = document.querySelector("#sidebar-nav")
    let menuIdWatch = navItems.filter(el => el.roles.includes(moderator.role))
    let currPath = location.pathname

    sidebarNav.innerHTML = ""

    menuIdWatch.forEach(el => {
        sidebarNav.innerHTML += `
        <a href="${el.path}" class="sidebar-nav__item ${el.path === currPath ? "active" : ""}">
        <img src=${el.icon} alt="{-}" />
        <span>${el.label}</span>
        </a>
        ` 
    })
   sidebarNav.innerHTML += `
         <a class="sidebar-nav__item logout-btn">
        <img src="/src/icons/log out.svg" alt="{-}" />
        <span>Вийти</span>
        </a>
   `
   sidebarNav.addEventListener("click", (event) => {
       if(event.target.closest(".logout-btn")) {
        logout()
       }
   })
}

export {renderNavigation}