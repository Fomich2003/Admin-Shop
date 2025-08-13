import { serverURL } from "../utils/constants.js";

async function fetchStatistics() {
  try {
    let token = sessionStorage.getItem("token");
    if (!token) throw new Error("Permission denied!");

    let res = await fetch(serverURL + "/statistic", {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${token}`
      },
    });
    if (!res.ok) {
      throw new Error("Failed to fetch statistics");
    }
    return await res.json();
  } catch (error) {
    console.error("Error fetching statistics:", error);
  }
}

export { fetchStatistics };