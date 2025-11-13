import { Router } from "express";
import ProdutoController from "../controllers/ProdutoController.js";


const router = Router();

router.get("/produtos", ProdutoController.listarTodos);
router.get("/produtos/:id", ProdutoController.buscaPorId);
router.post("/produtos", ProdutoController.criar);
router.put("/produtos/:id", ProdutoController.atualizar);
router.delete("/produtos/:id", ProdutoController.deletar);



export default router;