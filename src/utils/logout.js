    function logout() {
        sessionStorage.removeItem("token")
        location.pathname = "/"
    }

    export default logout