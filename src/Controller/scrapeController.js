// Importamos el servicio usando la ruta exacta de tu Opción 2
import { scrapeWebsite } from '../Service/scrapeService.js';

export const getData = async (req, res) => {
    const { url } = req.query;

    // Validación obligatoria de la guía: Verificar que venga la URL
    if (!url) {
        return res.status(400).json({ 
            status: 'error', 
            message: 'Falta el parámetro requerido: Por favor, proporciona una URL (?url=...)' 
        });
    }

    try {
        // Llamamos a la capa de servicios que usa Cheerio
        const data = await scrapeWebsite(url);
        
        // Respuesta exitosa (Código 200) con los 3 datos mínimos extraídos
        return res.status(200).json({
            status: 'success',
            data: data
        });
    } catch (error) {
        // Manejo controlado de errores (Código 500)
        return res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
};