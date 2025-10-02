class OperationPointEmbedGenerator {

    configuration = {
        baseUrl: 'https://api.operation-point.jpromi.com'
    }

    constructor() {
        this.settings = new Proxy({
            width: 600,
            height: 400,
            embedType: null,
            source: 'country',
            federalState: 'la',
            viewType: 'map',
        }, {
            set: (target, prop, value) => {
                target[prop] = value;
                this.#updatePreview();
                this.#updateSettings();
                this.#updateExportCode();
                return true;
            }
        });

        this.params = new Proxy({
            style: 'dark',
            stroke: false,
        }, {
            set: (target, prop, value) => {
                target[prop] = value;
                this.#updatePreview();
                this.#updateSettings();
                this.#updateExportCode();
                return true;
            }
        });

        this.embedCodeOutputOption = new Proxy({ value: 'html' }, {
            set: (target, prop, value) => {
                target[prop] = value;
                this.#updateExportOption();
                return true;
            }
        });

        this.#updatePreview();
        this.#updateSettings();
        this.#updateTypeSelector();
        this.#updateExportCode();
    }

    settings = null;

    params = null;

    embedCodeOutputOption = null;

    selectType(type) {
        if (this.settings.embedType === type) {
            this.settings.embedType = null;
        } else {
            this.settings.embedType = type;
        }
        this.#updateTypeSelector();
    }

    selectAllInTextarea(element) {
        element.focus();
        element.select();
        document.execCommand('copy');
    }

    #updatePreview() {
        const previewContainer = document.getElementById('embed-preview');
        previewContainer.innerHTML = '';

        switch (this.settings.embedType) {
            case 'vector':
                const img = document.createElement('img');
                img.src = this.#generateUrl();
                previewContainer.appendChild(img);
        }
    }

    #updateSettings() {
        if(this.settings.source === 'federal-state') {
            document.getElementById('federal-state-fields').style.display = 'flex';
        } else {
            document.getElementById('federal-state-fields').style.display = 'none';
        }
    }

    #updateTypeSelector() {

        // update selected selector
        const selectors = document.querySelectorAll('.embed-type-selector');

        selectors.forEach((selector) => {
            if (selector.dataset.type === this.settings.embedType) {
                selector.classList.add('selected');
            } else {
                selector.classList.remove('selected');
            }
        });

        // update generator
        const generator = document.getElementById('generator');
        if (this.settings.embedType === null) {
            generator.dataset.embedType = '';
        } else {
            generator.dataset.embedType = this.settings.embedType;
        }
    }

    #updateExportOption() {
        const options = document.getElementById('embed-code-options').querySelectorAll('button');
        options.forEach((option) => {
            if (option.dataset.type === this.embedCodeOutputOption.value) {
                option.classList.add('selected');
            } else {
                option.classList.remove('selected');
            }
        });

        this.#updateExportCode();
    }

    #updateExportCode() {
        const output = document.getElementById('embed-code-output');
        
        if (this.embedCodeOutputOption.value === 'url') {
            output.value = this.#generateUrl();
        } else if (this.embedCodeOutputOption.value === 'html') {
            switch (this.settings.embedType) {
                case 'iframe':
                    output.value = `<iframe src="${this.#generateUrl()}" width="${this.settings.width}" height="${this.settings.height}" style="border:none;"></iframe>`;
                    break;
                case 'vector':
                    output.value = `<img src="${this.#generateUrl()}" />`;
                    break;
                default:
                    output.value = '';
                    break;
            }
        }
    }

    #generateUrl() {
        let url = new URL(`${this.configuration.baseUrl}/embed`);

        switch (this.settings.embedType) {
            case 'iframe':
                url.pathname += '/html';
                break;
            case 'vector':
                url.pathname += '/vector';
                break;
        }

        switch (this.settings.viewType) {
            case 'map':
                url.pathname += '/map';
                break;
            case 'list':
                url.pathname += '/list';
                break;
        }

        if (this.settings.source == 'federal-state' && this.settings.federalState) {
            url.pathname += `/${this.settings.federalState}`;
        } else {
            url.pathname += `/${this.settings.source}`;
        }

        if (this.settings.embedType === 'vector') {
            url.pathname += `.svg`;
        }

        switch (this.settings.embedType) {
            case 'iframe':
                
                break;
            case 'vector':
                url.searchParams.set('style', this.params.style);
                url.searchParams.set('stroke', this.params.stroke.toString());
                break;
        }

        return url.toString();
    }

}

const opeg = new OperationPointEmbedGenerator();