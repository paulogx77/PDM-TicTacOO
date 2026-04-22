import { Jogador } from "./Jogador";
import { Tabuleiro } from "./Tabuleiro";

export class CPU extends Jogador {
  constructor(simbolo: string) {
    super(simbolo);
  }

  jogar(tabuleiro: Tabuleiro): number {
    const casas = tabuleiro.getCasas();

    for (let i = 0; i < casas.length; i++) {
      if (casas[i] === null) {
        return i; // joga na primeira vazia
      }
    }

    return -1;
  }
}