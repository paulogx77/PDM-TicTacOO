import { CPU } from "./CPU";
import { Jogador } from "./Jogador";
import { Tabuleiro } from "./Tabuleiro";

export class JogoDaVelha {
  private tabuleiro: Tabuleiro;
  private jogador1: Jogador;
  private jogador2: Jogador;
  private jogadorAtual: Jogador;

  constructor() {
    this.tabuleiro = new Tabuleiro();
    this.jogador1 = new Jogador("X");
    this.jogador2 = new CPU("O");

    this.jogadorAtual = this.jogador1;
  }

  jogar(posicao: number) {
    if (!this.tabuleiro.jogar(posicao, this.jogadorAtual.simbolo)) {
      console.log("Jogada inválida");
      return;
    }

    const vencedor = this.tabuleiro.verificarVencedor();

    if (vencedor) {
      console.log(`Jogador ${vencedor} venceu!`);
      return;
    }

    if (this.tabuleiro.verificarEmpate()) {
      console.log("Empate!");
      return;
    }

    this.trocarJogador();

    if (this.jogadorAtual instanceof CPU) {
      const jogadaCPU = this.jogadorAtual.jogar(this.tabuleiro);
      this.jogar(jogadaCPU);
    }
  }

  trocarJogador() {
    this.jogadorAtual =
      this.jogadorAtual === this.jogador1
        ? this.jogador2
        : this.jogador1;
  }

  getTabuleiro() {
    return this.tabuleiro.getCasas();
  }
}