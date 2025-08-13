import { serverURL } from "../utils/constants.js";

async function getAllProducts() {
  try {
    let res = await fetch(serverURL + "/products");
    if (!res.ok) throw new Error("Server error");
    let data = await res.json();
    return data;
  } catch (error) {
    throw error;
  }
}

async function deleteProduct(productId) {
  try {
    let token = sessionStorage.getItem("token");
    if (!token) throw new Error("Permission denied!");

    let res = await fetch(serverURL + "/products/delete/" + productId, {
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

async function updateProduct(updatedProduct) {
  try {
    let token = sessionStorage.getItem("token");
    if (!token) throw new Error("Permission denied!");

    console.log(updatedProduct);

    let res = await fetch(serverURL + "/products/update", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify(updatedProduct)
    });

    if (!res.ok) throw new Error("Server error");

    let data = await res.json();
    return data;
  } catch (error) {
    throw error;
  }
}


async function createProduct({ title, descr, price, discount, category, imgs = [] }) {
  try {
    const token = sessionStorage.getItem("token");
    if (!token) throw new Error("Permission denied!");


    if (!title || !descr || price === undefined || discount === undefined || !category) {
      throw new Error("All fields are required");
    }

    const payload = {
      title,
      descr,
      price: Number(price),
      discount: Number(discount),
      category,
      imgs
    };

    const res = await fetch(`${serverURL}/products/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      const text = await res.text();
      throw new Error(text || "Server error");
    }

    const data = await res.json();
    return data;
  } catch (error) {
    throw error;
  }
}


function getLocalProduct(allProducts, productId) {
  return allProducts.find(el => el._id === productId) || null;
}

export { getAllProducts, getLocalProduct, deleteProduct, updateProduct, createProduct};
