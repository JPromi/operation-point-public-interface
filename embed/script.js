class OperationPointEmbedGenerator {
    
    constructor(type) {
    }

    embedType = null;

    selectType(type) {
        if (this.embedType === type) {
            this.embedType = null;
        } else {
            this.embedType = type;
        }
        this.#updateTypeSelector();
    }

    #updateTypeSelector() {
        const selectors = document.querySelectorAll('.embed-type-selector');

        selectors.forEach((selector) => {
            if (selector.dataset.type === this.embedType) {
                selector.classList.add('selected');
            } else {
                selector.classList.remove('selected');
            }
        });
    }

}

const opeg = new OperationPointEmbedGenerator();