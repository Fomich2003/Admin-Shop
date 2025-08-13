import convertDate from "./convertDate.js"

function renderTable(config, data, handlers) {
    let mainContent = document.querySelector(".main__content")
    mainContent.innerHTML = ""

    try {
        if (!config || !Array.isArray(config)) throw new Error("Config error!")
        if (!data || !Array.isArray(data)) throw new Error("Data error!")
        if (!handlers || !Array.isArray(handlers)) throw new Error("Handlers error!")
        let isErrorConfig = config.find(el => !Object.hasOwn(data[0], el.key));
        if (isErrorConfig) throw new Error("Config error!")

        let table = document.createElement("div")
        table.classList.add("main__table")

        table.innerHTML += `
        <div class="main__table-top">
        ${config.map(el => `<div class="main__table-top__item">${el.label}</div>`).join("")}
        ${handlers ? `<div class="main__table-top__item"></div>` : ""}
        </div>`

        table.innerHTML += `
        <div class="main__table-body">
        ${data.map((item, index) => `<div class="main__table-row">
            ${config.map(col => `<div class="main__table-item">${col.key == "createdAt" ? convertDate(item[col.key]) : item[col.key]}</div>`).join("")}
            ${handlers ? `<div class="main__table-item main__table-action__item">
                <button data-index="${index}" class="main__table-item__drops">
                <figure></figure>
                <figure></figure>
                <figure></figure>
                </button>
                <div class="main__table-item__dropdawn">
                ${handlers.map(el => `<button data-product=${item._id} data-id="${el.id}">${el.label}</button>`).join("")}
                </div>
                </div>` : ""}
           </div>`).join("")}
           <div class="main__table-item__backs"></div>
       </div> `

        table.addEventListener("click", (event) => {
            let currEvent = handlers.find(el => el.id === event.target.dataset.id)
            if (currEvent) {
                currEvent.handle(event.target.dataset.product)
            } else if (event.target.closest(".main__table-item__drops")) {
                let dropdawns = table.querySelectorAll(".main__table-item__dropdawn")
                let backs = table.querySelector(".main__table-item__backs")
                dropdawns.forEach(el => el.classList.remove("active"))
                dropdawns[event.target.closest(".main__table-item__drops").dataset.index].classList.add("active")
                backs.classList.add("active")
            } else if (event.target.closest(".main__table-item__backs")) {
                let dropdawns = table.querySelectorAll(".main__table-item__dropdawn")
                let backs = table.querySelector(".main__table-item__backs")
                dropdawns.forEach(el => el.classList.remove("active"))
                backs.classList.remove("active")
            }
        })

        mainContent.append(table)
    } catch (error) {
        console.log(error.message);
    }
}

export default renderTable