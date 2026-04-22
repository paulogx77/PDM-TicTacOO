"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JogoDaVelha = void 0;
var CPU_1 = require("./CPU");
var Jogador_1 = require("./Jogador");
var Tabuleiro_1 = require("./Tabuleiro");
var JogoDaVelha = /** @class */ (function () {
    function JogoDaVelha() {
        this.tabuleiro = new Tabuleiro_1.Tabuleiro();
        this.jogador1 = new Jogador_1.Jogador("X");
        this.jogador2 = new CPU_1.CPU("O");
        this.jogadorAtual = this.jogador1;
    }
    JogoDaVelha.prototype.jogar = function (posicao) {
        if (!this.tabuleiro.jogar(posicao, this.jogadorAtual.simbolo)) {
            console.log("Jogada inválida");
            return;
        }
        var vencedor = this.tabuleiro.verificarVencedor();
        if (vencedor) {
            console.log("Jogador ".concat(vencedor, " venceu!"));
            return;
        }
        if (this.tabuleiro.verificarEmpate()) {
            console.log("Empate!");
            return;
        }
        this.trocarJogador();
        if (this.jogadorAtual instanceof CPU_1.CPU) {
            var jogadaCPU = this.jogadorAtual.jogar(this.tabuleiro);
            this.jogar(jogadaCPU);
        }
    };
    JogoDaVelha.prototype.trocarJogador = function () {
        this.jogadorAtual =
            this.jogadorAtual === this.jogador1
                ? this.jogador2
                : this.jogador1;
    };
    JogoDaVelha.prototype.getTabuleiro = function () {
        return this.tabuleiro.getCasas();
    };
    return JogoDaVelha;
}());
exports.JogoDaVelha = JogoDaVelha;
