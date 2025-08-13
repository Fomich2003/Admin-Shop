import verifyJwToken from "./verif-script.js";
import logout from "../utils/logout.js";
import { renderHeader } from "../ui/header.js";
import { renderNavigation } from "../ui/navigation.js";
import renderPageLoader from "../utils/renderPageLoader.js";
import renderPageHeader from "../ui/renderPageHeader.js";
import { getAllComments, deleteComment } from "../service/comments-service.js";
import renderTable from "../utils/table.js";
import createHandle from "../utils/createHandle.js";
import showNotify from "../utils/notify.js";
import { closeModalWindow } from "../ui/modalWindow.js";
import convertDate from "../utils/convertDate.js";

function truncateText(text, maxLines) {
    if (!text) return '';

    const avgCharsPerLine = 24;
    const maxChars = maxLines * avgCharsPerLine;

    if (text.length <= maxChars) {
        return text;
    }

    return text.substring(0, maxChars).trim() + '...';
}

const config = [
    { id: 1, key: "name", label: "Name" },
    { id: 2, key: "lastname", label: "Last Name" },
    { id: 3, key: "text", label: "Text", truncate: true },
    { id: 4, key: "rate", label: "Rate" },
    { id: 5, key: "createdAt", label: "Date" }
];

verifyJwToken().then(user => {
    renderPage(user);
}).catch(error => {
    console.error("Token verification failed:", error);
    logout();
});

function renderPage(user) {
    renderPageLoader();
    renderHeader(user);
    renderNavigation(user);
    renderPageHeader("Коментарі")

    getAllComments().then(comments => {
        const preparedComments = comments.map(comment => ({
            ...comment,
            text: truncateText(comment.text, 2)
        }));

        const viewHandle = (commentId) => {
            const currComment = comments.find(c => c._id === commentId);

            if (!currComment) {
                showNotify("Comment is undefined", "error");
                return;
            }

            const htmlCode = `
                <div class="view-container">
                    <h2 class="view-title">Comment Details</h2>
                    <ul class="view-list">
                        <li><strong>Name:</strong> ${currComment.name}</li>
                        <li><strong>Last Name:</strong> ${currComment.lastname}</li>
                        <li><strong>Text:</strong> ${currComment.text}</li>
                        <li><strong>Rate:</strong> ${currComment.rate}/10</li>
                        <li><strong>Date:</strong> ${convertDate(currComment.createdAt)}</li>
                    </ul>
                </div>
            `;
            return { htmlCode };
        };

        const deleteHandle = (commentId) => {
            const currComment = comments.find(c => c._id === commentId);

            if (!currComment) {
                showNotify("Коментар не знайдено", "error");
                return;
            }

            const htmlCode = `
                <div class="delete-confirmation">
                    <h2>Підтвердження видалення</h2>
                    <p>Ви точно хочете видалити цей коментар?</p>
                    <div class="comment-preview">
                        <strong>Автор:</strong> ${currComment.name} ${currComment.lastname}<br>
                        <strong>Текст:</strong> ${currComment.text.substring(0, 100)}${currComment.text.length > 100 ? '...' : ''}
                    </div>
                    <div class="modal-btn-group">
                        <button class="btn btn-red" id="handle-delete">Видалити</button>
                        <button class="btn" id="handle-close">Скасувати</button>
                    </div>
                </div>
            `;

            const modalMethods = [
                {
                    selector: "#handle-delete",
                    event: () => {
                        const deleteBtn = document.querySelector("#handle-delete");
                        deleteBtn.disabled = true;
                        deleteBtn.textContent = "Видалення...";

                        deleteComment(commentId)
                            .then(() => {
                                showNotify("Коментар успішно видалено", "success");
                                setTimeout(() => {
                                    location.reload();
                                }, 1000);
                            })
                            .catch(error => {
                                console.error("Delete error:", error);
                                showNotify("Під час видалення сталась помилка: " + error.message, "error");
                                deleteBtn.disabled = false;
                                deleteBtn.textContent = "Видалити";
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

        renderTable(config, preparedComments, handlers);

    }).catch(error => {
        console.error("Failed to load comments:", error);
        showNotify("Не вдалося завантажити коментарі: " + error.message, "error");
    });
}