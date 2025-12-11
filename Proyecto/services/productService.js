// Servicio para traer productos de la API de Platzi
const API_URL = "https://api.escuelajs.co/api/v1/products";

export class ProductService {
    // Obtener todos los productos
    static async getAllProducts(limit = 10) {
        try {
            const response = await fetch(`${API_URL}?offset=0&limit=${limit}`);
            const products = await response.json();
            return products;
        } catch (error) {
            console.error("Error al obtener productos:", error);
            return [];
        }
    }

    // Obtener un producto por ID
    static async getProductById(id) {
        try {
            const response = await fetch(`${API_URL}/${id}`);
            const product = await response.json();
            return product;
        } catch (error) {
            console.error("Error al obtener producto:", error);
            return null;
        }
    }

    // Obtener productos por categoría
    static async getProductsByCategory(categoryId, limit = 10) {
        try {
            const response = await fetch(`${API_URL}?categoryId=${categoryId}&limit=${limit}`);
            const products = await response.json();
            return products;
        } catch (error) {
            console.error("Error al obtener productos por categoría:", error);
            return [];
        }
    }
}
