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
    // tentativa de jogada
    const sucesso = this.tabuleiro.jogar(
      posicao,
      this.jogadorAtual.simbolo
    );

    if (!sucesso) return;

    // verifica fim de jogo
    if (this.tabuleiro.verificarVencedor()) return;
    if (this.tabuleiro.verificarEmpate()) return;

    this.trocarJogador();

    // CPU joga automaticamente
    if (this.jogadorAtual instanceof CPU) {
      const jogadaCPU = this.jogadorAtual.jogar(this.tabuleiro);
      if (jogadaCPU !== -1) {
        this.jogar(jogadaCPU);
      }
    }
  }

  private trocarJogador() {
    this.jogadorAtual =
      this.jogadorAtual === this.jogador1
        ? this.jogador2
        : this.jogador1;
  }

  getEstado() {
    return {
      tabuleiro: this.tabuleiro.getCasas(),
      jogadorAtual: this.jogadorAtual.simbolo,
      vencedor: this.tabuleiro.verificarVencedor(),
      empate: this.tabuleiro.verificarEmpate(),
    };
  }

  resetar() {
    this.tabuleiro.resetar();
    this.jogadorAtual = this.jogador1;
  }
}