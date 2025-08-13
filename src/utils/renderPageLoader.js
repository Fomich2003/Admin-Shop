function renderPageLoader() {
    let loader = document.querySelector(".loader")
    setTimeout(() => {
        loader.style.display="none"
    },800)
}
export default renderPageLoader