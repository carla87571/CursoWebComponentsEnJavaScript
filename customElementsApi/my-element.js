const template = document.createElement('div');
template.innerHTML = `
    <style> 
        .texto {
            color: red;
            font-size: 30px;
        }
        p {
            color: blue;
            font-size: 20px;
        }
    </style>
    <p class="texto">Hola Mundo 2!!</p>
    <p>texto ejemplo para la clase!</p>
`;    
class myElement extends HTMLElement {
    constructor() {
        super();
        this.p = document.createElement('p');
    }
    connectedCallback() {
        this.p.textContent = "Hola Mundo!!";
        this.appendChild(this.p);
        this.appendChild(template);
    }
}
customElements.define('my-element', myElement);