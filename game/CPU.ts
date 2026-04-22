import { Jogador } from "./Jogador";
import { Tabuleiro } from "./Tabuleiro";

export class CPU extends Jogador {
  jogar(tabuleiro: Tabuleiro): number {
    const casas = tabuleiro.getCasas();

    for (let i = 0; i < casas.length; i++) {
      if (casas[i] === null) return i;
    }

    return -1;
  }
}