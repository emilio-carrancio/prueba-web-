import { Router } from 'express';
// Conecta directo con tu carpeta Controller y su archivo
import { getData } from '../Controller/scrapeController.js'; 

const router = Router();

// Define el camino /scrape
router.get('/scrape', getData);

export default router;