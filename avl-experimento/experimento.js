const { ArvoreAVL } = require('./avl');

/**
 * Gera um array com `qtde` números distintos em [min, max].
 * Usa algoritmo de embaralhamento total, eficiente mesmo para intervalos grandes.
 */
function gerarNumerosDistintos(qtde, min, max) {
    const total = max - min + 1;
    if (qtde > total) {
        throw new Error(`Não é possível gerar ${qtde} números distintos no intervalo [${min}, ${max}] (apenas ${total} disponíveis).`);
    }
    // Gera todos os números possíveis
    const todos = Array.from({ length: total }, (_, i) => min + i);
    // Embaralha (Fisher-Yates)
    for (let i = todos.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [todos[i], todos[j]] = [todos[j], todos[i]];
    }
    // Retorna os primeiros `qtde`
    return todos.slice(0, qtde);
}

console.log("=== EXPERIMENTO ÁRVORE AVL (VERSÃO MELHORADA) ===\n");

const avl = new ArvoreAVL();

// 1. Gerar 100 números distintos
const valores = gerarNumerosDistintos(100, -500, 500);
console.log(`✓ Gerados ${valores.length} números aleatórios distintos no intervalo [-500, 500].`);

// 2. Inserir na árvore
console.log("\n--- Inserindo na AVL ---");
for (let v of valores) {
    avl.inserir(v);
}
console.log(`Inserção concluída. Total de nós inseridos: ${avl.contarNos()}`);

// 3. Verificar propriedade AVL após inserções
console.log("\n--- VERIFICAÇÃO APÓS INSERÇÃO ---");
const avlOk1 = avl.verificarAVL();
console.log(`RESULTADO: Árvore é AVL? ${avlOk1 ? "SIM ✅" : "NÃO ❌"}`);

// 4. Imprimir todos os nós com seus fatores de balanceamento
console.log("\n--- IMPRESSÃO DE TODOS OS NÓS (valor e FB) ---");
avl.imprimirTodosComFB();

// 5. Escolher 20 índices aleatórios distintos para remover
//    (baseado no array original, mas a remoção é feita na árvore)
const indicesRemover = new Set();
while (indicesRemover.size < 20) {
    indicesRemover.add(Math.floor(Math.random() * valores.length));
}
const chavesRemover = Array.from(indicesRemover).map(i => valores[i]);

console.log("\n--- REMOVENDO 20 NÚMEROS ALEATÓRIOS ---");
let removidosComSucesso = 0;
for (let chave of chavesRemover) {
    const removido = avl.remover(chave);
    if (removido) {
        console.log(`✓ Removido: ${chave}`);
        removidosComSucesso++;
    } else {
        console.log(`⚠️ Chave ${chave} não estava na árvore (ignorada).`);
    }
}
console.log(`Total removidos efetivamente: ${removidosComSucesso}`);

// 6. Verificar novamente a propriedade AVL
console.log("\n--- VERIFICAÇÃO APÓS REMOÇÕES ---");
const avlOk2 = avl.verificarAVL();
console.log(`RESULTADO: Árvore ainda é AVL? ${avlOk2 ? "SIM ✅" : "NÃO ❌"}`);

// 7. Imprimir estado final
console.log("\n--- IMPRESSÃO DOS NÓS RESTANTES (valor e FB) ---");
avl.imprimirTodosComFB();

// 8. Estatísticas finais
console.log("\n--- ESTATÍSTICAS FINAIS ---");
console.log(`Quantidade de nós na árvore: ${avl.contarNos()}`);
console.log(`Altura da árvore: ${avl.alturaArvore()}`);
console.log(`Árvore AVL válida: ${avl.verificarAVL() ? "Sim" : "Não"}`);

console.log("\n=== FIM DO EXPERIMENTO ===");