import { renderModalWindow } from "../ui/modalWindow.js";

function createHandle(handleId, handleLabel, modalConfig) {

    return {
        id: handleId,
        label: handleLabel,
        handle: function (productId) {
            let { htmlCode, modalMethods } = modalConfig(productId)

            if (!modalMethods) modalMethods = []

            renderModalWindow(htmlCode, modalMethods)
        }
    }
}

export default createHandle