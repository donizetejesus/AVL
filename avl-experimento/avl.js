/**
 * Nó da árvore AVL
 */
class No {
    constructor(chave) {
        this.chave = chave;
        this.esquerdo = null;
        this.direito = null;
        this.altura = 0;
    }
}

/**
 * Árvore AVL com operações de inserção, remoção, balanceamento e verificações
 */
class ArvoreAVL {
    constructor() {
        this.raiz = null;
    }

    // ========== MÉTODOS PRIVADOS (auxiliares internos) ==========

    /**
     * Retorna a altura de um nó (ou -1 se nulo)
     */
    _altura(no) {
        return no ? no.altura : -1;
    }

    /**
     * Atualiza a altura do nó com base nas alturas dos filhos
     */
    _atualizarAltura(no) {
        if (!no) return;
        const hEsq = this._altura(no.esquerdo);
        const hDir = this._altura(no.direito);
        no.altura = 1 + Math.max(hEsq, hDir);
    }

    /**
     * Retorna o fator de balanceamento (FB = altura(dir) - altura(esq))
     */
    _fatorBalanceamento(no) {
        if (!no) return 0;
        return this._altura(no.direito) - this._altura(no.esquerdo);
    }

    /**
     * Rotação simples à esquerda (caso RR)
     */
    _rotacaoEsquerda(x) {
        const y = x.direito;
        const B = y.esquerdo;

        y.esquerdo = x;
        x.direito = B;

        this._atualizarAltura(x);
        this._atualizarAltura(y);
        return y;
    }

    /**
     * Rotação simples à direita (caso LL)
     */
    _rotacaoDireita(y) {
        const x = y.esquerdo;
        const C = x.direito;

        x.direito = y;
        y.esquerdo = C;

        this._atualizarAltura(y);
        this._atualizarAltura(x);
        return x;
    }

    /**
     * Aplica rotações para rebalancear o nó, se necessário.
     * Retorna a nova raiz do subproblema.
     */
    _rebalancear(no) {
        if (!no) return null;
        this._atualizarAltura(no);
        const fb = this._fatorBalanceamento(no);

        // Pesado à esquerda (FB = -2)
        if (fb === -2) {
            if (this._fatorBalanceamento(no.esquerdo) <= 0) {
                // LL
                return this._rotacaoDireita(no);
            } else {
                // LR
                no.esquerdo = this._rotacaoEsquerda(no.esquerdo);
                return this._rotacaoDireita(no);
            }
        }
        // Pesado à direita (FB = +2)
        if (fb === 2) {
            if (this._fatorBalanceamento(no.direito) >= 0) {
                // RR
                return this._rotacaoEsquerda(no);
            } else {
                // RL
                no.direito = this._rotacaoDireita(no.direito);
                return this._rotacaoEsquerda(no);
            }
        }
        // Já balanceado
        return no;
    }

    /**
     * Encontra o nó com menor chave a partir de um ponto
     */
    _encontrarMinimo(no) {
        while (no && no.esquerdo) no = no.esquerdo;
        return no;
    }

    /**
     * Inserção recursiva interna
     */
    _inserirRecursivo(no, chave) {
        if (!no) return new No(chave);

        if (chave < no.chave) {
            no.esquerdo = this._inserirRecursivo(no.esquerdo, chave);
        } else if (chave > no.chave) {
            no.direito = this._inserirRecursivo(no.direito, chave);
        } else {
            // Chave duplicada: não insere
            return no;
        }
        return this._rebalancear(no);
    }

    /**
     * Remoção recursiva interna.
     * Retorna o novo nó raiz ou null.
     */
    _removerRecursivo(no, chave) {
        if (!no) return null;

        if (chave < no.chave) {
            no.esquerdo = this._removerRecursivo(no.esquerdo, chave);
        } else if (chave > no.chave) {
            no.direito = this._removerRecursivo(no.direito, chave);
        } else {
            // Nó encontrado
            if (!no.esquerdo && !no.direito) {
                // Folha
                return null;
            }
            if (!no.esquerdo) {
                // Apenas filho direito
                return no.direito;
            }
            if (!no.direito) {
                // Apenas filho esquerdo
                return no.esquerdo;
            }
            // Dois filhos: substitui pelo sucessor in-order
            const sucessor = this._encontrarMinimo(no.direito);
            no.chave = sucessor.chave;
            no.direito = this._removerRecursivo(no.direito, sucessor.chave);
        }
        return this._rebalancear(no);
    }

    /**
     * Percursos internos (acumulam strings)
     */
    _emOrdemRecursivo(no, callback) {
        if (!no) return;
        this._emOrdemRecursivo(no.esquerdo, callback);
        callback(no.chave);
        this._emOrdemRecursivo(no.direito, callback);
    }

    _imprimirFBRecursivo(no, callback) {
        if (!no) return;
        this._imprimirFBRecursivo(no.esquerdo, callback);
        callback(no.chave, this._fatorBalanceamento(no));
        this._imprimirFBRecursivo(no.direito, callback);
    }

    _verificarAVLRecursivo(no) {
        if (!no) return true;
        const fb = this._fatorBalanceamento(no);
        if (fb < -1 || fb > 1) return false;
        return this._verificarAVLRecursivo(no.esquerdo) && this._verificarAVLRecursivo(no.direito);
    }

    _contarNosRecursivo(no) {
        if (!no) return 0;
        return 1 + this._contarNosRecursivo(no.esquerdo) + this._contarNosRecursivo(no.direito);
    }

    _exibirRecursivo(no, nivel, linhas) {
        if (!no) return;
        this._exibirRecursivo(no.direito, nivel + 1, linhas);
        linhas.push("    ".repeat(nivel) + `${no.chave} (fb=${this._fatorBalanceamento(no)})`);
        this._exibirRecursivo(no.esquerdo, nivel + 1, linhas);
    }

    // ========== MÉTODOS PÚBLICOS ==========

    /**
     * Insere uma chave na árvore.
     * Duplicatas são ignoradas silenciosamente.
     */
    inserir(chave) {
        this.raiz = this._inserirRecursivo(this.raiz, chave);
    }

    /**
     * Remove uma chave da árvore, se existir.
     * @returns {boolean} true se a chave foi removida, false se não existia.
     */
    remover(chave) {
        const tamanhoAntes = this.contarNos();
        this.raiz = this._removerRecursivo(this.raiz, chave);
        const tamanhoDepois = this.contarNos();
        return tamanhoDepois < tamanhoAntes;
    }

    /**
     * Retorna o número total de nós na árvore.
     */
    contarNos() {
        return this._contarNosRecursivo(this.raiz);
    }

    /**
     * Verifica se toda a árvore satisfaz a propriedade AVL (|FB| ≤ 1).
     */
    verificarAVL() {
        return this._verificarAVLRecursivo(this.raiz);
    }

    /**
     * Retorna a altura da árvore (raiz = 0, -1 se vazia).
     */
    alturaArvore() {
        return this._altura(this.raiz);
    }

    /**
     * Imprime todos os nós em ordem crescente com seus respectivos fatores de balanceamento.
     */
    imprimirTodosComFB() {
        const linhas = [];
        this._imprimirFBRecursivo(this.raiz, (chave, fb) => {
            linhas.push(`Chave: ${String(chave).padStart(4)}   |   FB: ${fb}`);
        });
        console.log("--------------------------------------------");
        if (linhas.length === 0) console.log("Árvore vazia.");
        else console.log(linhas.join("\n"));
        console.log("--------------------------------------------");
    }

    /**
     * Exibe a árvore de forma visual (rotacionada 90°, raiz à esquerda).
     */
    exibir() {
        const linhas = [];
        this._exibirRecursivo(this.raiz, 0, linhas);
        if (linhas.length === 0) {
            console.log("Árvore vazia.");
        } else {
            console.log(linhas.join("\n"));
        }
    }

    /**
     * Percorre a árvore em ordem e retorna um array com as chaves.
     */
    emOrdemArray() {
        const resultado = [];
        this._emOrdemRecursivo(this.raiz, (v) => resultado.push(v));
        return resultado;
    }

    /**
     * Imprime a árvore em ordem (para console).
     */
    emOrdem() {
        console.log(this.emOrdemArray().join(" "));
    }
}

module.exports = { ArvoreAVL, No };