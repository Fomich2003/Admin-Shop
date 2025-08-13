function showNotify(message, isError) {
    let body = document.body

    let notifyBox = document.createElement("div")
    notifyBox.classList.add(`notify-box`)
    if (isError) notifyBox.classList.add(`error`)

    notifyBox.innerHTML = `<span>${message}</span>`

    body.appendChild(notifyBox)

    setTimeout(() => {
        body.removeChild(notifyBox)
    }, 4000)
}

export default showNotify