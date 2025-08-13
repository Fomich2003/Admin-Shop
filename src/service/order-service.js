import { serverURL } from "../utils/constants.js";

async function getAllOrders() {
    try {
        let token = sessionStorage.getItem("token");
        if (!token) throw new Error("Permission denied!");

        let res = await fetch(serverURL + "/orders/all", {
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


async function deleteOrder(orderId) {
    try {
        let token = sessionStorage.getItem("token");
        if (!token) throw new Error("Permission denied!");

        let res = await fetch(serverURL + "/orders/delete/" + orderId, {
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

async function changeOrderStatus(orderData) {
    try {
        let token = sessionStorage.getItem("token");
        if (!token) throw new Error("Permission denied!");

        let res = await fetch(serverURL + "/orders/change-status", {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(orderData)
        });

        if (!res.ok) throw new Error("Server error");

        let data = await res.json();
        return data;
    } catch (error) {
        throw error;
    }
}

function getLocalOrder(allOrders, orderId) {
 return allOrders.find(el => el._id === orderId) || null;
}

export { getAllOrders, getLocalOrder, deleteOrder, changeOrderStatus };