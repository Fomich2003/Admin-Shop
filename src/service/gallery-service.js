import { serverURL } from "../utils/constants.js";

async function getAllGallery() {
    try {
        let token = sessionStorage.getItem("token");
        if (!token) throw new Error("Permission denied!");

        let res = await fetch(serverURL + "/gallery/images", {
            method: "GET",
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

async function deleteImage(imageName) {
	try {
		const token = sessionStorage.getItem("token");

		const res = await fetch(serverURL + "/gallery/delete-image/" + imageName, {
			method: "DELETE",
			headers: {
				"Authorization": `Bearer ${token}`
			}
		});

		if (!res.ok) throw new Error("Не вдалося видалити зображення");

		return await res.json();
	} catch (error) {
		throw error;
	}
}

async function uploadImages(images) {
  try {
    const token = sessionStorage.getItem("token");

    const res = await fetch(`${serverURL}/gallery/upload-images`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${token}`
      },
      body: images
    });

    if (!res.ok) {
      throw new Error("Не вдалося завантажити зображення");
    }

    return await res.json();
  } catch (error) {
    throw error;
  }
}

export { getAllGallery, deleteImage, uploadImages };
