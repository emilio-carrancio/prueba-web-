import * as cheerio from 'cheerio';

/**
 * Servicio encargado de procesar el HTML usando Cheerio
 */
export const scrapeWebsite = async (url) => {
    // 1. Simulamos un HTML que obtendríamos de la URL (Requerimiento de la guía)
    const htmlSimulado = `
        <div class="producto">
            <h1 class="titulo-producto">Videojuego Elden Ring</h1>
            <span class="precio">$59.99</span>
            <p class="stock">Disponible en tienda</p>
        </div>
    `;

    // 2. Cargamos el HTML en Cheerio para poder consultar el DOM
    const $ = cheerio.load(htmlSimulado);

    // 3. Extraemos los 3 datos mínimos que pide la guía usando selectores CSS
    const titulo = $('.titulo-producto').text().trim();
    const precio = $('.precio').text().trim();
    const disponibilidad = $('.stock').text().trim();

    // Validación básica: verificar que los selectores obtuvieron resultados
    if (!titulo || !precio) {
        throw new Error('No se pudieron extraer los datos requeridos del HTML.');
    }

    // Devuelve los resultados estructurados en un objeto JSON
    return {
        titulo,
        precio,
        disponibilidad
    };
};