import { serverURL } from "../utils/constants.js";

async function getAllClients() {
    try {
        let token = sessionStorage.getItem("token");
        if (!token) throw new Error("Permission denied!");

        let res = await fetch(serverURL + "/clients/all", {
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

async function deleteClients(clientId) {
    try {
        let token = sessionStorage.getItem("token");
        if (!token) throw new Error("Permission denied!");

        let res = await fetch(serverURL + "/clients/delete/" + clientId, {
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
 
function getLocalClient(allClients, clientId) {
 return allClients.find(el => el._id === clientId) || null;
}

export { getAllClients, deleteClients, getLocalClient };