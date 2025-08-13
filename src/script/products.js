import verifyJwToken from "./verif-script.js";
import logout from "../utils/logout.js";
import { renderHeader } from "../ui/header.js";
import { renderNavigation } from "../ui/navigation.js";
import renderPageLoader from "../utils/renderPageLoader.js";
import renderPageHeader from "../ui/renderPageHeader.js";
import { getAllProducts, getLocalProduct, deleteProduct, updateProduct, createProduct } from "../service/product-service.js";
import showNotify from "../utils/notify.js";
import renderTable from "../utils/table.js";
import createHandle from "../utils/createHandle.js";
import { renderModalWindow } from "../ui/modalWindow.js";
import { closeModalWindow } from "../ui/modalWindow.js";
import formCreating from "../utils/formCreating.js";
import { getAllGallery } from "../service/gallery-service.js";
import { baseImageUrl } from "../utils/constants.js";
import formEditing from "../utils/formEditing.js";

const config = [
  { id: 1, key: "title", label: "Name" },
  { id: 2, key: "price", label: "Price" },
  { id: 3, key: "discount", label: "Discount" },
  { id: 4, key: "category", label: "Category" }
];

const configForm = [
  {
    id: 1,
    key: "title",
    label: "Name",
    formEditing: { field: "input", type: "text" }
  },
  {
    id: 2,
    key: "descr",
    label: "Description",
    formEditing: { field: "textarea", type: "text", rows: 4, style: "resize:none" }
  },
  {
    id: 3,
    key: "price",
    label: "Price",
    formEditing: { field: "input", type: "number", min: "10", max: "999999" }
  },
  {
    id: 4,
    key: "discount",
    label: "Discount",
    formEditing: { field: "input", type: "number", min: "0", max: "99" }
  },
  {
    id: 5,
    key: "category",
    label: "Category",
    formEditing: {
      field: "select",
      type: "select",
      option: ["Смартфони", "Планшети"]
    }
  },
];

verifyJwToken()
  .then(moderator => renderPage(moderator))
  .catch(() => logout());

function renderPage(moderator) {
  renderPageLoader();
  renderHeader(moderator);
  renderNavigation(moderator);

  getAllGallery().then(result => {
    configForm.push({
      id: 6,
      key: "imgs",
      label: "Product Images",
      formEditing: {
        field: "select",
        type: "select",
        multiple: true,
        option: result.allImageNames.map(img => {
          return {
            value: img,
            preview: `&lt;img width="100px" height="100px" src="${baseImageUrl + img}" alt="${img}"&gt;`
          }
        }),
      },
    });
  });

  renderPageHeader(
    "Продукти",
    () => {
      const formCreatingHtml = formCreating(configForm);
      const formCreatingMethods = [
        {
          selector: ".form-creating",
          event: event => {
            event.preventDefault();
            const formData = new FormData(event.target);

            const productData = {
              title: formData.get("title")?.trim(),
              descr: formData.get("descr")?.trim(),
              price: formData.get("price"),
              discount: formData.get("discount"),
              category: formData.get("category")?.trim(),
              imgs: formData.getAll("imgs")
            };

            createProduct(productData).then(response => {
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
    "Додати продукт"
  );

  getAllProducts().then(products => {
    const viewHandle = productId => {
      let currProduct = getLocalProduct(products, productId);
      if (!currProduct) {
        return { htmlCode: "<p>Продукт не знайдено</p>" };
      }
      const htmlCode = `
        <div class="view-container">
          <h2 class="view-title">Product Details</h2>
          <ul class="view-list">
            <li><strong>Name:</strong> ${currProduct.title}</li>
            <li><strong>Description:</strong> ${currProduct.descr}</li>
            <li><strong>Price:</strong> ${currProduct.price} грн</li>
            <li><strong>Discount:</strong> ${currProduct.discount}%</li>
            <li><strong>Category:</strong> ${currProduct.category}</li>
            <li class="view-image">
              <strong>Image:</strong>
              <div class="view-image__box">
                ${currProduct.imgs?.map((img, index) => `<img src="${baseImageUrl + img}" alt="${currProduct.title + index}">`).join("") || "—"}
              </div>
            </li>
          </ul>
        </div>
      `;
      return { htmlCode };
    };

    const editHandle = productId => {
      let currProduct = getLocalProduct(products, productId);
      if (!currProduct) {
        return { htmlCode: "<p>Продукт не знайдено</p>" };
      }
      const modalMethods = [
        {
          selector: ".form-editing",
          event: event => {
            event.preventDefault();
             const formData = new FormData(event.target);

            const productData = {
              _id: productId,
              title: formData.get("title")?.trim(),
              descr: formData.get("descr")?.trim(),
              price: Number(formData.get("price")),
              discount: Number(formData.get("discount")),
              category: formData.get("category")?.trim(),
              imgs: formData.getAll("imgs")
            };

            updateProduct(productData)
              .then(data => {
                showNotify(data.message || "Продукт оновлено");
              })
              .catch(error => {
                showNotify(error.message, "error");
              })
              .finally(() => {
                setTimeout(() => location.reload(), 1200);
              });
          },
          type: "submit"
        }
      ];

      return {
        htmlCode: formEditing(currProduct, configForm),
        modalMethods
      };
    };

    const deleteHandle = productId => {
      const htmlCode = `
        <h2>Ви точно хочете видалити цей продукт?</h2>
        <div class="modal-btn-group">
          <button class="btn btn-red" id="handle-delete">Видалити</button>
          <button class="btn" id="handle-close">Скасувати</button>
        </div>
      `;
      const modalMethods = [
        {
          selector: "#handle-delete",
          event: () => {
            deleteProduct(productId)
              .then(() => location.reload())
              .catch(() => showNotify("Помилка під час видалення", "error"));
          },
          type: "click"
        },
        {
          selector: "#handle-close",
          event: closeModalWindow,
          type: "click"
        }
      ];
      return { htmlCode, modalMethods };
    };

    const handlers = [
      createHandle("view-btn", "Переглянути", viewHandle),
      createHandle("edit-btn", "Редагувати", editHandle),
      createHandle("delete-btn", "Видалити", deleteHandle)
    ];

    renderTable(config, products, handlers);
  });
}
