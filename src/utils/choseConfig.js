function connectChoices(config) {
    const choicesCss = document.createElement('link');
    choicesCss.rel = 'stylesheet';
    choicesCss.href = 'https://cdn.jsdelivr.net/npm/choices.js/public/assets/styles/choices.min.css';

    const choicesScript = document.createElement('script');
    choicesScript.src = 'https://cdn.jsdelivr.net/npm/choices.js/public/assets/scripts/choices.min.js';
    choicesScript.defer = true;

    document.head.appendChild(choicesCss);
    document.head.appendChild(choicesScript);

    function waitForChoices() {
        if (typeof Choices !== 'undefined') {
            config.forEach((el) => {
                if (el.formEditing.field === "select" && el.formEditing.multiple) {
                    const selectId = `select-${el.key}`;
                    const selectElement = document.getElementById(selectId);

                    console.log(selectElement);

                    if (selectElement) {
                        new Choices(selectElement, {
                            removeItemButton: true,
                            placeholder: true,
                            placeholderValue: `Оберіть ${el.label.toLowerCase()}...`,
                            searchPlaceholderValue: 'Пошук...',
                            itemSelectText: '',
                            maxItemCount: -1,
                            duplicateItemsAllowed: false,
                            allowHTML: true,
                        });
                    }
                }
            });
        } else {
            setTimeout(waitForChoices, 100);
        }
    }

    waitForChoices();
}

export default connectChoices;
