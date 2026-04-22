"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Tabuleiro = void 0;
var Tabuleiro = /** @class */ (function () {
    function Tabuleiro() {
        this.casas = Array(9).fill(null);
    }
    Tabuleiro.prototype.jogar = function (posicao, jogador) {
        if (this.casas[posicao] !== null)
            return false;
        this.casas[posicao] = jogador;
        return true;
    };
    Tabuleiro.prototype.getCasas = function () {
        return this.casas;
    };
    Tabuleiro.prototype.verificarVencedor = function () {
        var vitorias = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8],
            [0, 3, 6], [1, 4, 7], [2, 5, 8],
            [0, 4, 8], [2, 4, 6]
        ];
        for (var _i = 0, vitorias_1 = vitorias; _i < vitorias_1.length; _i++) {
            var _a = vitorias_1[_i], a = _a[0], b = _a[1], c = _a[2];
            if (this.casas[a] &&
                this.casas[a] === this.casas[b] &&
                this.casas[b] === this.casas[c]) {
                return this.casas[a];
            }
        }
        return null;
    };
    Tabuleiro.prototype.verificarEmpate = function () {
        return this.casas.every(function (c) { return c !== null; });
    };
    Tabuleiro.prototype.resetar = function () {
        this.casas = Array(9).fill(null);
    };
    return Tabuleiro;
}());
exports.Tabuleiro = Tabuleiro;
