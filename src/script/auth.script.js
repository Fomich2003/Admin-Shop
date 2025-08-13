import { login } from "../service/auth.service.js";
import showNotify from "../utils/notify.js";

let form = document.querySelector("form")
let inpLogin = document.querySelector(".inp-login")
let inpPassword = document.querySelector(".inp-password")

form.addEventListener("submit", (event) => {
    event.preventDefault()

    login({ login: inpLogin.value, password: inpPassword.value})
    .then(result => {
        if(!result.token) throw new Error("")

            sessionStorage.setItem("token", result.token)
            location.pathname = "/src/pages/dashboard.html"
    }).catch(() => showNotify("Login or password invalid", "error"))
})

