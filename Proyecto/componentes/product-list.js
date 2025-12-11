import { ProductService } from '../services/productService.js';

class ProductList extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    async connectedCallback() {
        // Mostrar mensaje de carga
        this.shadowRoot.innerHTML = `
            <style>
                .loading {
                    text-align: center;
                    padding: 40px;
                    font-size: 20px;
                    color: #666;
                }
                .products-container {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
                    gap: 20px;
                    padding: 20px;
                }
                @media (max-width: 768px) {
                    .products-container {
                        grid-template-columns: 1fr;
                    }
                }
            </style>
            <div class="loading">Cargando productos...</div>
        `;

        // Traer productos de la API
        await this.loadProducts();
    }

    async loadProducts() {
        try {
            // Obtener solo 3 productos de la API
            const limit = this.getAttribute('limit') || 3;
            const products = await ProductService.getAllProducts(limit);
            
            // Renderizar productos
            this.render(products);
        } catch (error) {
            console.error('Error al cargar productos:', error);
            this.shadowRoot.innerHTML = `
                <div class="loading">Error al cargar productos. Intenta de nuevo.</div>
            `;
        }
    }

    render(products) {
        // Crear contenedor
        const container = document.createElement('div');
        container.className = 'products-container';

        // Crear un <product-card> por cada producto de la API
        products.forEach(product => {
            const card = document.createElement('product-card');
            
            // Asignar atributos desde los datos de la API
            card.setAttribute('img', product.images[0] || './imgs/default.png');
            card.setAttribute('title', product.title);
            card.setAttribute('description', product.description);
            card.setAttribute('price', product.price);
            card.setAttribute('collection', product.category?.name || 'General');
            
            container.appendChild(card);
        });

        // Limpiar y agregar al shadow DOM
        this.shadowRoot.innerHTML = '';
        this.shadowRoot.appendChild(this.getStyles());
        this.shadowRoot.appendChild(container);
    }

    getStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .products-container {
                display: flex;
                flex-wrap: wrap;
                gap: 20px;
                padding: 20px;
                justify-content: center;
                max-width: 1400px;
                margin: 0 auto;
            }
            @media (max-width: 1200px) {
                .products-container {
                    flex-direction: column;
                    align-items: center;
                }
            }
        `;
        return style;
    }
}

customElements.define('product-list', ProductList);
