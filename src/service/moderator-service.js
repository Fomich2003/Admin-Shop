import { serverURL } from "../utils/constants.js";

async function getAllModerator() {
    try {
        let token = sessionStorage.getItem("token");
        if (!token) throw new Error("Permission denied!");

        let res = await fetch(serverURL + "/moderators/all", {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`
            },
        });

        if (!res.ok) throw new Error("Server error");
        let data = await res.json();
        return data;
    } catch (error) {
        throw error;
    }
}

async function deleteModerator(moderatorId) {
    try {
        let token = sessionStorage.getItem("token");
        if (!token) throw new Error("Permission denied!");

        let res = await fetch(serverURL + "/moderators/delete/" + moderatorId, {
            method: "DELETE",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        if (!res.ok) throw new Error("Server error");

        let data = await res.json();
        return data;
    } catch (error) {
        throw error;
    }
}

async function createModerator({ name, lastname, phone, login, password, role }) {
    try {
        let token = sessionStorage.getItem("token");
        if (!token) throw new Error("Permission denied!");

        if (!name || !lastname || !phone || !login || !password || !role) {
            throw new Error("All fields are required");
        }

        let res = await fetch(serverURL + "/moderators/create", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({ name, lastname, phone, login, password, role })
        });

        if (!res.ok) throw new Error("Server error");

        let data = await res.json();
        return data;

    } catch (error) {
        throw error;
    }
}


function getLocalModerator(allModerator, moderatorId) {
    return allModerator.find(el => el._id === moderatorId) || null;
}

export { getAllModerator, deleteModerator, getLocalModerator, createModerator };