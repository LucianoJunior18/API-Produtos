import produtos from "../database/database.js";
import Produto from "../models/Produto.js";

class ProdutoController {
  
  listarTodos(req, res) {
    if (produtos.length > 0) {
      return res.status(200).send(produtos); 
    } else {
      return res.status(204).send(); 
    }
  }


  buscaPorId(req, res) {
    const { id } = req.params;
    const produtoEncontrado = produtos.find((produto) => produto.id === id);

    if (produtoEncontrado) {
      return res.status(200).json(produtoEncontrado);
    } else {
      return res.status(404).send({ message: "Not Found", status: 404 });
    }
  }

  criar(req, res) {
    const { nome, categoria, preco } = req.body;
    const novoProduto = new Produto(nome, categoria, preco);
    produtos.push(novoProduto);
    return res.status(201).json(novoProduto);
  }


  atualizar(req, res) {
    const { id } = req.params;
    const { nome, categoria, preco } = req.body;

    const indexProdutoEncontrado = produtos.findIndex(
      (produto) => produto.id === id
    );

    if (indexProdutoEncontrado !== -1) {
      produtos[indexProdutoEncontrado] = {
        ...produtos[indexProdutoEncontrado], 
        nome,
        categoria,
        preco,
      };

      return res.status(200).json(produtos[indexProdutoEncontrado]);
    } else {
      return res.status(400).send({ message: "ID Not Found ", status: 404 });
    }
  }


  deletar(req, res) {
    const { id } = req.params;
    const indexProdutoEncontrado = produtos.findIndex(
      (produto) => produto.id === id
    );

    if (indexProdutoEncontrado !== -1) {
      produtos.splice(indexProdutoEncontrado, 1);

      return res.status(204).json({
        message: "Produto deletado com sucesso",
        status: 200,
      }); 
    } else {
      return res.status(400).send({ message: "ID Not Found ", status: 404 });
    }
  }
}



export default new ProdutoController();