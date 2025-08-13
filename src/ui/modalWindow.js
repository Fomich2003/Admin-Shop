function closeModalWindow() {
    let modals = document.querySelectorAll(".modal")
    modals.forEach(modal => modal.remove())
}

function renderModalWindow(content, modalMethods) {
    closeModalWindow()
    let body = document.body
    let modal = document.createElement("div")
    let modalWindow = document.createElement("div")
    let modalCloseBtn = document.createElement("button")

    modal.classList.add("modal")
    modalWindow.classList.add("modal__window")
    modalCloseBtn.classList.add("modal__close-btn")

    modalWindow.innerHTML = `
   <div class="modal__window-content">
       ${content}
    </div>`

    modalCloseBtn.textContent = "✖️"
    modalCloseBtn.addEventListener("click", closeModalWindow)

    modalWindow.appendChild(modalCloseBtn)
    modal.appendChild(modalWindow)
    body.appendChild(modal)

    modalMethods.forEach(method => {
        const element = modalWindow.querySelector(method.selector)
        if (!element) return
        element.addEventListener(method.type, method.event)
    })
}

export { closeModalWindow, renderModalWindow }