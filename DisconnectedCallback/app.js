class MyCustomElement extends HTMLElement {
    constructor() {
        super();
        console.log("Hola desde el constructor - Memoria")
        
    }
    connectedCallback() {
        console.log("Hola desde el connectedCallback - DOM")
    }
    disconnectedCallback() {
        console.log("Hola desde el disconnectedCallback - El elemento fue removido del DOM")
    }
}
customElements.define('my-custom-element', MyCustomElement);

document.querySelector('my-custom-element').remove();