function renderPageHeader(title, handle, btnText) {
    const pageHeader = document.querySelector(".main__header")

    pageHeader.innerHTML += `<h1>${title}</h1>`

    if (handle || btnText) {
        pageHeader.innerHTML += `<button class="btn main__header-btn">${btnText}</button>`
    }

    pageHeader.addEventListener("click", (event) => {
        if(event.target.closest(".main__header-btn")) {
            handle()
        }
    })
}

export default renderPageHeader