import express from 'express';
import produtoRoutes from './routes/produtoRoutes.js'

const PORT = 3000;

const app = express();
app.use(express.json());


app.get('/', (req, res) => {
    res.status(200).send("Bem-vindo , API do Catálogo funcionando!");
});


app.use(produtoRoutes)


app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}/`);
});