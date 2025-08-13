function renderHeader(moderator) {
    let userName = document.querySelector(".header-user-name")
    userName.innerHTML = moderator.name + " " + moderator.lastname
}

export { renderHeader }