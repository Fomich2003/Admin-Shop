import verifyJwToken from "./verif-script.js";
import logout from "../utils/logout.js";
import { renderHeader } from "../ui/header.js";
import { renderNavigation } from "../ui/navigation.js";
import renderPageHeader from "../ui/renderPageHeader.js";
import renderPageLoader from "../utils/renderPageLoader.js";
import { getAllModerator, deleteModerator, getLocalModerator, createModerator } from "../service/moderator-service.js";
import renderTable from "../utils/table.js";
import createHandle from "../utils/createHandle.js";
import showNotify from "../utils/notify.js";
import { closeModalWindow } from "../ui/modalWindow.js";
import convertDate from "../utils/convertDate.js";
import { renderModalWindow } from "../ui/modalWindow.js";
import formCreating from "../utils/formCreating.js";

const config = [
    { id: 1, key: "name", label: "Name" },
    { id: 2, key: "lastname", label: "Last Name" },
    { id: 3, key: "role", label: "Role" },
    { id: 4, key: "createdAt", label: "Date" }
];

const configCreateModerator = [
    {
        id: 1,
        key: "name",
        label: "Name",
        formEditing: {
            field: "input",
            type: "text"
        }
    },
    {
        id: 2,
        key: "lastname",
        label: "Last Name",
        formEditing: {
            field: "input",
            type: "text"
        }
    },
    {
        id: 3,
        key: "phone",
        label: "Phone",
        formEditing: {
            field: "input",
            type: "text"
        }
    },
    {
        id: 4,
        key: "login",
        label: "Login",
        formEditing: {
            field: "input",
            type: "text"
        }
    },
    {
        id: 5,
        key: "password",
        label: "Password",
        formEditing: {
            field: "input",
            type: "text"
        }
    },
    {
        id: 6,
        key: "role",
        label: "Role",
        formEditing: {
            field: "select",
            type: "select",
            option: [
                "owner",
                "admin",
                "modders",
                "cleaner"
            ]
        }
    },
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
  renderPageHeader(
  "Модератори",
  () => {
    const formCreatingHtml = formCreating(configCreateModerator);
    const formCreatingMethods = [
      {
        selector: ".form-creating",
        event: (event) => {
          event.preventDefault();

          const formData = new FormData(event.target);

          const moderatorData = {
            name: formData.get("name").trim(),
            lastname: formData.get("lastname").trim(),
            phone: formData.get("phone").trim(),
            login: formData.get("login").trim(),
            password: formData.get("password").trim(),
            role: formData.get("role")
          };

          createModerator(moderatorData).then(response => {
            if (response.status) {
              showNotify(response.message);
            } else {
              showNotify(response.message, "error");
            }
          }).catch(error => {
            showNotify(error.message, "error");
          }).finally(() => {
            setTimeout(() => {
              location.reload();
            }, 1200);
          });
        },
        type: "submit"
      }
    ];
    renderModalWindow(formCreatingHtml, formCreatingMethods);
  },
  "Додати модератора"
);

    getAllModerator().then(moderator => {
        const viewHandle = (moderatorId) => {
            let currModerator = getLocalModerator(moderator, moderatorId);

            const htmlCode = `
        <div class="view-container">
          <h2 class="view-title">Moderator Details</h2>
          <ul class="view-list">
            <li><strong>Name:</strong> ${currModerator.name}</li>
            <li><strong>Last Name:</strong> ${currModerator.lastname}</li>
            <li><strong>Login:</strong> ${currModerator.login}</li>
            <li><strong>Password:</strong> ${currModerator.password}</li>
            <li><strong>Phone:</strong> ${currModerator.phone}</li>
           <li><strong>Date:</strong> ${convertDate(currModerator.createdAt)}</li>
          </ul>
        </div>
      `;

            return { htmlCode };
        };

        const deleteHandle = (moderatorId) => {
            const htmlCode = `
                <h2>Ви точно хочете видалити цього модератора?</h2>
                <div class="modal-btn-group">
                    <button class="btn btn-red" id="handle-delete">Видалити</button>
                    <button class="btn" id="handle-close">Скасувати</button>
                </div>
            `;

            const modalMethods = [
                {
                    selector: "#handle-delete",
                    event: () => {
                        deleteModerator(moderatorId).then(() => {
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

        renderTable(config, moderator, handlers);
    });
}
