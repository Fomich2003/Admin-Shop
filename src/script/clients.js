import verifyJwToken from "./verif-script.js";
import logout from "../utils/logout.js";
import { renderHeader } from "../ui/header.js";
import { renderNavigation } from "../ui/navigation.js";
import renderPageLoader from "../utils/renderPageLoader.js";
import renderPageHeader from "../ui/renderPageHeader.js";
import { getAllClients, deleteClients, getLocalClient } from "../service/clients-service.js";
import renderTable from "../utils/table.js";
import createHandle from "../utils/createHandle.js";
import showNotify from "../utils/notify.js";
import { closeModalWindow } from "../ui/modalWindow.js";
import convertDate from "../utils/convertDate.js";

const config = [
    { id: 1, key: "name", label: "Name" },
    { id: 2, key: "lastname", label: "Last Name" },
    { id: 3, key: "email", label: "Email" },
    { id: 4, key: "createdAt", label: "Date" }
];

verifyJwToken().then(moderator => {
    renderPage(moderator);
}).catch(() => {
    logout();
});

function renderPage(moderator) {
    renderPageLoader();
    renderHeader(moderator);
    renderNavigation(moderator);
    renderPageHeader("Клієнти")

    getAllClients().then(clients => {
        const viewHandle = (clientId) => {
            let currClient = getLocalClient(clients, clientId);

            const htmlCode = `
        <div class="view-container">
          <h2 class="view-title">Client Details</h2>
          <ul class="view-list">
            <li><strong>Name:</strong> ${currClient.name}</li>
            <li><strong>Last Name:</strong> ${currClient.lastname}</li>
            <li><strong>Email:</strong> ${currClient.email}</li>
            <li><strong>Login:</strong> ${currClient.login}</li>
            <li><strong>Password:</strong> ${currClient.password}</li>
            <li><strong>Phone:</strong> ${currClient.phone}</li>
           <li><strong>Date:</strong> ${convertDate(currClient.createdAt)}</li>
          </ul>
        </div>
      `;

            return { htmlCode };
        };

        const deleteHandle = (clientId) => {
            const htmlCode = `
                <h2>Ви точно хочете видалити цолго клієнта?</h2>
                <div class="modal-btn-group">
                    <button class="btn btn-red" id="handle-delete">Видалити</button>
                    <button class="btn" id="handle-close">Скасувати</button>
                </div>
            `;

            const modalMethods = [
                {
                    selector: "#handle-delete",
                    event: () => {
                        deleteClients(clientId).then(() => {
                            location.reload();
                        }).catch(() => {
                            showNotify("Під час видалення сталась помилка", "error");
                        });
                    },
                    type: "click"
                },
                {
                    selector: "#handle-close",
                    event: closeModalWindow,
                    type: "click"
                }
            ];

            return {
                htmlCode,
                modalMethods
            };
        };



        const handlers = [
            createHandle("view-btn", "Переглянути", viewHandle),
            createHandle("delete-btn", "Видалити", deleteHandle)
        ];

        renderTable(config, clients, handlers);
    });
}
