import { serverURL } from "../utils/constants.js";

async function login(loginData) {
    try {
        let response = await fetch(serverURL + "/moderators/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(loginData)
        })

        if (!response.ok) throw new Error("Server send error, status:", response.status)
        let data = response.json()

        return data
    } catch (error) {
        throw error
    }
}

async function verif() {
    try {
        let token = sessionStorage.getItem("token")

        if (!token) throw new Error("Token is undefined, please auth")

        let response = await fetch(serverURL + "/moderators/verif", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
        })

        if (!response.ok) throw new Error("Server send error, status:", response.status)
        let data = response.json()

        return data
    } catch (error) {
        throw error
    }
}

export {login, verif}