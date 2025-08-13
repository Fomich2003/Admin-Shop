import verifyJwToken from "./verif-script.js";
import logout from "../utils/logout.js";
import { renderHeader } from "../ui/header.js";
import { renderNavigation } from "../ui/navigation.js";
import renderPageLoader from "../utils/renderPageLoader.js";
import renderPageHeader from "../ui/renderPageHeader.js";
import { getAllOrders, getLocalOrder, deleteOrder, changeOrderStatus } from "../service/order-service.js";
import renderTable from "../utils/table.js";
import createHandle from "../utils/createHandle.js";
import showNotify from "../utils/notify.js";
import { closeModalWindow } from "../ui/modalWindow.js";
import convertDate from "../utils/convertDate.js";
import formEditing from "../utils/formEditing.js";

const config = [
  { id: 1, key: "name", label: "Name" },
  { id: 2, key: "lastname", label: "Last Name" },
  { id: 3, key: "fullPrice", label: "Full Price" },
  { id: 4, key: "createdAt", label: "Date" },
  { id: 5, key: "status", label: "Status" }
];

const configEditingForm = [
    {
        id: 1,
        key: "status",
        label: "Status",
        formEditing: {
            field: "select",
            type: "select",
            option: [
                "створення",
                "в очікуванні",
                "надіслано",
                "доставлено",
                "відмовлено",
                "повернення коштів",
                "отримано",
            ]
        }
    }
]

verifyJwToken().then(moderator => {
  renderPage(moderator);
}).catch(() => {
  logout();
});

function renderPage(moderator) {
  renderPageLoader();
  renderHeader(moderator);
  renderNavigation(moderator);
      renderPageHeader("Замовлення")

  getAllOrders().then(orders => {
    const viewHandle = (orderId) => {
      let currOrder = getLocalOrder(orders, orderId);

      const htmlCode = `
        <div class="view-container">
          <h2 class="view-title">Order Details</h2>
          <ul class="view-list">
            <li><strong>Name:</strong> ${currOrder.name}</li>
            <li><strong>Last Name:</strong> ${currOrder.lastname}</li>
            <li><strong>Phone:</strong> ${currOrder.phone}</li>
             <li><strong>Delivery:</strong> ${currOrder.delivery}</li>
            <li><strong>Address:</strong> ${currOrder.deliveryAddress}</li>
            <li><strong>Warehouse:</strong> ${currOrder.deliveryWarehouse}</li>
           <li><strong>Full Price:</strong> ${currOrder.fullPrice}</li>
           <li><strong>Status:</strong> ${currOrder.status}</li>
           <li><strong>Date:</strong> ${convertDate(currOrder.createdAt)}</li>
                  <li class="view-products">
                    <strong>Products:</strong>
                    <div class="view-products__box">
                            <div class="profile__content-orders__list">
                            <table>
                                <thead>
                                    <tr>
                                        <td>Фото товару</td>
                                        <td>Назва товару</td>
                                        <td>Ціна за 1 товар</td>
                                        <td>Кількість</td>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${currOrder.prodsList.map(prod => {
        return `
                                        <tr>
                                            <td><img src="${prod.imgs[0]}" alt="${prod.title}"></td>
                                            <td>${prod.title}</td>
                                            <td>${prod.price} ₴</td>
                                            <td>${prod.counts}</td>
                                        </tr>
                                        `
      }).join("")}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </li>
          </ul>
        </div>
      `;

      return { htmlCode };
    };

    const deleteHandle = (orderId) => {
      const htmlCode = `
                <h2>Ви точно хочете видалити це замовлення?</h2>
                <div class="modal-btn-group">
                    <button class="btn btn-red" id="handle-delete">Видалити</button>
                    <button class="btn" id="handle-close">Скасувати</button>
                </div>
            `;

      const modalMethods = [
        {
          selector: "#handle-delete",
          event: () => {
            deleteOrder(orderId).then(() => {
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

    const changeStatusHandle = (orderId) => {
      let currOrder = getLocalOrder(orders, orderId);
      const modalMethods = [
        {
          selector: ".form-editing",
          event: (event) => {
            event.preventDefault();
            const formData = new FormData(event.target);

            const orderToUpdate = { _id: orderId };

            formData.forEach((value, key) => {
                orderToUpdate[key] = value;
            });

            changeOrderStatus(orderToUpdate)
              .then(data => {
                if (data.status) {
                  showNotify(data.message);
                } else {
                  showNotify(data.message, "error");
                }
              })
              .catch(error => {
                showNotify(error.message, "error");
              })
              .finally(() => {
                setTimeout(() => {
                  location.reload();
                }, 1200);
              });
          },
          type: "submit"
        }
      ];

      return {
        htmlCode: `<h2 style="margin-bottom: 20px">Change order status</h2> ${formEditing(currOrder, configEditingForm)}`,
        modalMethods
      };
    };



    const handlers = [
      createHandle("view-btn", "Переглянути", viewHandle),
      createHandle("delete-btn", "Видалити", deleteHandle),
      createHandle("change-btn", "Змінити", changeStatusHandle)
    ];

    renderTable(config, orders, handlers);
  });
}
