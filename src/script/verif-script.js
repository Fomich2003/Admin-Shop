import { verif } from "../service/auth.service.js";
import logout from "../utils/logout.js";

async function verifyJwToken() {
    try {
        const result = await verif()
        console.log(result)
        return result.moderator
    } catch (error) {
        logout()
        console.log(error.message)
    }
}

export default verifyJwToken