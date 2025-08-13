import verifyJwToken from "./verif-script.js";
import logout from "../utils/logout.js";
import { renderHeader } from "../ui/header.js";
import { renderNavigation } from "../ui/navigation.js";
import renderPageLoader from "../utils/renderPageLoader.js";
import renderPageHeader from "../ui/renderPageHeader.js";
import { getAllGallery, deleteImage, uploadImages } from "../service/gallery-service.js";
import { baseImageUrl } from "../utils/constants.js";
import showNotify from "../utils/notify.js";
import { renderModalWindow, closeModalWindow } from "../ui/modalWindow.js";

verifyJwToken().then(moderator => {
	renderPage(moderator)
}).catch(() => {
	logout()
})

function renderPage(moderator) {
	renderPageLoader();
	renderHeader(moderator);
	renderNavigation(moderator);
	renderPageHeader("Галерея", () => {
		const htmlCode = `
    <h2 class="gallery-add-title">Просто перетягни або нажми для завантаження</h2>
    <div class="gallery-add-zone">
      <input type="file" class="filepond" id="fileUpload" name="files" multiple />
    </div>
    <div class="modal-btn-group">
      <button class="btn gallery-upload-image" id="handle-upload">Завантажити</button>
    </div>
  `;

		let pond;

		const modalMethods = [
			{
				selector: "#handle-upload",
				event: () => {
					const files = pond.getFiles();
					if (files.length === 0) {
						alert("Будь ласка, виберіть файл.");
						return;
					}

					const formData = new FormData();

					files.forEach(({ file }) => {
						formData.append("images", file);
					});

					uploadImages(formData).then(response => {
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
				type: "click"
			}
		];

		renderModalWindow(htmlCode, modalMethods);

		FilePond.registerPlugin(
			FilePondPluginFileValidateSize,
			FilePondPluginFileValidateType
		);

		pond = FilePond.create(document.querySelector('.filepond'), {
			labelIdle: 'Перетягніть фото або <span class="filepond--label-action">оберіть вручну</span>',
			allowMultiple: true,
			maxFiles: 10,
			maxFileSize: '5MB',
			acceptedFileTypes: ['image/*'],
			instantUpload: false,
			storeAsFile: true,
		});
	}, "Додати фото");

	getAllGallery().then(data => {
		console.log(data);
		if (!data.status) throw new Error("Some went wrong");

		const mainContent = document.querySelector(".main__content");
		mainContent.innerHTML = "";

		const galleryImages = document.createElement("div");
		galleryImages.className = "gallery__images";

		data.allImageNames.forEach(img => {
			const box = document.createElement("div");
			box.className = "gallery__image-box";

			const image = document.createElement("img");
			image.src = baseImageUrl + img;

			const delBtn = document.createElement("button");
			delBtn.className = "image-delete";
			delBtn.dataset.name = img;
			delBtn.textContent = "x";

			box.appendChild(image);
			box.appendChild(delBtn);
			galleryImages.appendChild(box);
		});

		mainContent.appendChild(galleryImages);

		galleryImages.addEventListener("click", (event) => {
			if (event.target.closest(".image-delete")) {
				const imageName = event.target.dataset.name;
				let previewBox = event.target.parentElement;

				if (previewBox.classList.contains("image-box__preview")) {
					previewBox.classList.remove("image-box__preview");
				} else {
					const htmlCode = `
					<h2>Ви точно хочете видалити це фото?</h2>
					<div class="modal-image">
					<img src="${baseImageUrl + imageName}" alt="photo">
					</div>
					<div class="modal-btn-group">
						<button class="btn btn-red" id="handle-delete" data-name="${imageName}">Видалити</button>
						<button class="btn" id="handle-close">Скасувати</button>
					</div>
				`;

					const modalMethods = [
						{
							selector: "#handle-delete",
							event: () => {
								const imgName = document.querySelector("#handle-delete").dataset.name;

								deleteImage(imgName)
									.then(() => {
										showNotify("Зображення видалено");
										location.reload();
									})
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

					renderModalWindow(htmlCode, modalMethods);
				}
				return
			}

			if (event.target.closest(".gallery__image-box")) {
				event.target.parentElement.classList.toggle("image-box__preview");
			}
		});
	});
}
