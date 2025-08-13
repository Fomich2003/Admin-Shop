import connectChoices from "./choseConfig.js";

function formCreating(config) {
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

    if (field === "select" && el.key != "imgs") {
      option.forEach(op => {
        newField.innerHTML += `<option value="${op}">${op}</option>`;
      });
    }

       if (field === "select" && el.key === "imgs") {
      option.forEach(op => {
        newField.innerHTML += `<option value="${op.value}">${op.preview}</option>`;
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
  newForm.className = "form-editing form-creating";

  allFormFields.forEach(field => {
    newForm.innerHTML += field;
  });

  newForm.innerHTML += `<button class="btn form-creating-btn">Create</button>`;


  setTimeout(() => {
    connectChoices(config);
  }, 50);

  return newForm.outerHTML;
}

export default formCreating;
