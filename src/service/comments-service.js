import { serverURL } from "../utils/constants.js";

async function getAllComments() {
    try {
        let token = sessionStorage.getItem("token");
        if (!token) throw new Error("Permission denied!");

        let res = await fetch(serverURL + "/comments/all", {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            }
        });

        const contentType = res.headers.get("content-type");
        if (!res.ok || !contentType || !contentType.includes("application/json")) {
            const text = await res.text();
            throw new Error("Server response is not valid JSON:\n" + text);
        }

        let data = await res.json();
        if (!data.status) {
            throw new Error(data.message || "Failed to get comments");
        }
        
        return data.data;
    } catch (error) {
        console.error("getAllComments error:", error.message);
        throw error;
    }
}

async function deleteComment(commentId) {
    try {
        const token = sessionStorage.getItem("token");
        if (!token) throw new Error("Permission denied!");

        const res = await fetch(serverURL + "/comments/delete/" + commentId, {
            method: "DELETE",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            }
        });

        if (!res.ok) {
            const errorData = await res.json();
            throw new Error(errorData.message || "Server error");
        }

        const data = await res.json();
        if (!data.status) {
            throw new Error(data.message || "Failed to delete comment");
        }
        
        return data;
    } catch (error) {
        console.error("deleteComment error:", error.message);
        throw error;
    }
}

async function deleteMultipleComments(commentIds) {
    try {
        const token = sessionStorage.getItem("token");
        if (!token) throw new Error("Permission denied!");

        const res = await fetch(serverURL + "/comments/delete", {
            method: "DELETE",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ commentIds })
        });

        if (!res.ok) {
            const errorData = await res.json();
            throw new Error(errorData.message || "Server error");
        }

        const data = await res.json();
        if (!data.status) {
            throw new Error(data.message || "Failed to delete comments");
        }
        
        return data;
    } catch (error) {
        console.error("deleteMultipleComments error:", error.message);
        throw error;
    }
}

async function getCommentsByProduct(productId) {
    try {
        const res = await fetch(serverURL + "/comments/product/" + productId, {
            method: "GET",
            headers: {
                "Content-Type": "application/json"
            }
        });

        if (!res.ok) {
            const errorData = await res.json();
            throw new Error(errorData.message || "Server error");
        }

        const data = await res.json();
        if (!data.status) {
            throw new Error(data.message || "Failed to get comments");
        }
        
        return data.data;
    } catch (error) {
        console.error("getCommentsByProduct error:", error.message);
        throw error;
    }
}

async function createComment(commentData) {
    try {
        const token = sessionStorage.getItem("token");
        if (!token) throw new Error("Permission denied!");

        const res = await fetch(serverURL + "/comments/create", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify(commentData)
        });

        if (!res.ok) {
            const errorData = await res.json();
            throw new Error(errorData.message || "Server error");
        }

        const data = await res.json();
        if (!data.status) {
            throw new Error(data.message || "Failed to create comment");
        }
        
        return data.data;
    } catch (error) {
        console.error("createComment error:", error.message);
        throw error;
    }
}

function getLocalComment(allComments, commentId) {
    return allComments.find(el => el._id === commentId) || null;
}

export { 
    getAllComments, 
    deleteComment, 
    deleteMultipleComments,
    getCommentsByProduct,
    createComment,
    getLocalComment 
};