import connectChoices from "../utils/choseConfig.js";

function formEditing(dataToEdit, config) {
  let allFormFields = config.map(el => {
    let { field, type, min, max, rows, option, multiple } = el.formEditing;
    let newField = document.createElement(field);
    let newId = field + "-" + el.key;

    newField.setAttribute("type", type);
    newField.setAttribute("id", newId);
    newField.setAttribute("name", el.key);

    if (min) newField.setAttribute("min", min);
    if (max) newField.setAttribute("max", max);
    if (rows) newField.setAttribute("rows", rows);

    if (multiple) {
      newField.setAttribute("multiple", "multiple");
    }

    if (field === "input") {
      newField.setAttribute("value", dataToEdit[el.key] || "");
    }

    if (field === "textarea") {
      newField.textContent = dataToEdit[el.key] || "";
    }

    if (field === "select" && el.key !== "imgs") {
      const value = dataToEdit[el.key];
      option.forEach(op => {
        const isSelected = multiple
          ? value?.includes(op)
          : op === value;
        newField.innerHTML += `<option value="${op}" ${isSelected ? "selected" : ""}>${op}</option>`;
      });
    }

    if (field === "select" && el.key === "imgs") {
      const value = dataToEdit[el.key];
      option.forEach(op => {
        const isSelected = multiple
          ? value?.includes(op.value)
          : op.value === value;
        newField.innerHTML += `<option value="${op.value}" ${isSelected ? "selected" : ""}>${op.preview}</option>`;
      });
    }

    return `
      <div class="form-editing__field">
        <label for="${newId}">${el.label}</label>
        ${newField.outerHTML}
      </div>
    `;
  });

  let newForm = document.createElement("form");
  newForm.className = "form-editing";

  allFormFields.forEach(field => {
    newForm.innerHTML += field;
  });

  newForm.innerHTML += `<button class="btn form-editing-btn">Зберегти</button>`;

  setTimeout(() => {
    connectChoices(config);
  }, 50);

  return newForm.outerHTML;
}

export default formEditing;
