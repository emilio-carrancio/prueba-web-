import express from 'express';

import scrapeRoutes from './Routes/scrapeRoutes.js';


import { getData } from './Controller/scrapeController.js';

const app = express();
const PORT = 3000;


app.use(express.json());


app.get('/', (req, res, next) => {
    req.query.url = 'https://ejemplo.com';
    next();
}, getData);


app.use('/api', scrapeRoutes);


app.listen(PORT, () => {
    console.log(`Servidor backend Node.js corriendo en http://localhost:${PORT}`);
});