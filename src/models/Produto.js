import { v4 as uuid4 } from "uuid";

class Produto {
  constructor(nome, categoria, preco) {

    this.id = uuid4();  
    this.nome = nome;
    this.categoria = categoria;
    this.preco = preco;

  }
}



export default Produto;