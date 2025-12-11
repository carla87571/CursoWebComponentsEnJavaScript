class ProductCard extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
    }
    static get observedAttributes() {
        return ['img', 'title', 'description', 'price', 'collection', 'rotated'];
    }
    attributeChangedCallback(attrName, oldValue, newValue) {
        if (attrName === "img" ) {
            this.img = newValue;
        }
        if (attrName === "title" ) {
            this.title = newValue;
        }
        if (attrName === "description" ) {
            this.description = newValue;
        }
        if (attrName === "price" ) {
            this.price = newValue;
        }
        if (attrName === "collection" ) {
            this.collection = newValue;
        }
        if (attrName === "rotated" ) {
            this.rotated = newValue !== null;
        }
    }

    getTemplate() {
        const template = document.createElement('template');
        template.innerHTML = `
            <div class="container">
                <div class="imgBox">
                    <img src="${this.getAttribute('img')}" alt="Product Image Tennis" />
                </div>

                <div class="details">
                    <div class="content">   
                        <h2>
                            <span>${this.collection}</span><br>
                            ${this.title}
                        </h2>
                        <p>${this.description}</p>
                        <h3>$${this.price}</h3>
                        <button>Buy</button>
                    </div>
                </div>
            </div>

            ${this.getStyles()}
        `;
        return template;                    
    }
    getStyles() {
        return `
            <style>
                :host {
                    --primary-background: #5a6cb2;
                    display: block;
                    width: 100%;
                    max-width: 900px;
                    min-width: 280px;
                    margin: 0 auto;
                }
                .container {
                    position: relative;
                    display: flex;
                    flex-wrap: wrap;
                    justify-content: space-between;
                    width: 100%;
                    max-width: 900px;
                    height: 600px;
                    margin: 20px auto;
                    background-color: #fff;
                    align-items: center;
                    box-shadow: 0 4px 20px rgba(0,0,0,0.1);
                    border-radius: 10px;
                    overflow: hidden;
                    }
                .container .imgBox {
                    position: relative;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    width: 50%;
                    height: 100%;
                    background-color: var(--primary-background);
                    }    
                .container .imgBox:before {
                    position: absolute;
                    top: 20px;
                    left: 20px;
                    font-size: 8em;
                    font-weight: 800;
                    color: #000;
                    content: "Nike";
                    opacity: 0.1;
                    } 
                .container .imgBox img {
                    max-width: 80%;
                    max-height: 80%;
                    width: auto;
                    height: auto;
                    object-fit: contain;
                }
                /* Solo rotar si tiene el atributo 'rotated' */
                :host([rotated]) .container .imgBox img {
                    position: relative;
                    top: 100px;
                    left: -50px;
                    max-width: 720px;
                    max-height: 480px;
                    transform: rotate(-30deg);
                }
                .container .details {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    width: 50%;
                    height: 100%;
                    box-sizing: border-box;
                    padding: 40px;
                    }
                .container .details h2 {
                    margin-bottom: 25px;
                    font-size: 2.5em;
                    line-height: 0.8em;
                    color: #444;
                    }
                .container .details h2 span {
                    font-size: 0.4em;
                    text-transform: uppercase;
                    letter-spacing: 2px;
                    color: #999;
                }
                .container .details p {
                    max-width: 85%;
                    margin-left: 15%;
                    margin-bottom: 35px;
                    color: #333;
                    font-size: 15px;
                    text-align: justify;
                    }
                .container .details h3 {
                    float: left;
                    font-size: 2.5em;
                    color: #a2a2a2;
                    }
                .container .details button {
                    margin-top: 35px;
                    float: right;
                    padding: 15px 20px;
                    font-size: 16px;
                    color: #fff;
                    letter-spacing: 1px;
                    font-weight: 600;
                    text-transform: uppercase;
                    border-radius: 40px;
                    background-color: #5a6cb2;
                    cursor: pointer;
                    }
                @media (max-width: 1080px) {
                    .container {
                        height: auto;
                        width: auto;
                    }
                    .container .imgBox {
                        padding: 40px;
                        width: 100%;
                        box-sizing: border-box;
                        height: auto;
                        text-align: center;
                    }
                    .container .imgBox img {
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: auto;
                        max-height: 400px;
                        object-fit: contain;
                        transform: rotate(0deg);
                    }

                    .container .details {
                        width: 100%;
                        height: auto;
                        padding: 20px;
                    }

                    .container .details p {
                        max-width: 100%;
                        margin-left: 0;
                    }
                }
            </style>
        `;
    }

    render() {
        this.shadowRoot.appendChild(this.getTemplate().content.cloneNode(true));
    }
    connectedCallback() {
        this.render();
    }
}
customElements.define('product-card', ProductCard);