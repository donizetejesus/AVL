const { ArvoreAVL } = require('./avl');

const avl = new ArvoreAVL();

// Inserções conhecidas que disparam rotações
console.log("Inserindo: 30, 20, 10, 25, 5, 40, 35");
[30, 20, 10, 25, 5, 40, 35].forEach(v => avl.inserir(v));

console.log("\n--- Árvore visual (rotação à esquerda na raiz esperada?) ---");
avl.exibir();

console.log("\n--- Verificação AVL:", avl.verificarAVL() ? "OK" : "FALHA");
console.log("--- Em ordem:", avl.emOrdemArray());

// Remover um nó folha
avl.remover(5);
console.log("\n--- Após remover 5 (folha)");
avl.exibir();

// Remover nó com dois filhos
avl.remover(20);
console.log("\n--- Após remover 20 (dois filhos)");
avl.exibir();

console.log("\n--- Verificação final AVL:", avl.verificarAVL() ? "OK" : "FALHA");