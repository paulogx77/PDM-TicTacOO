export class Tabuleiro {
  private casas: (string | null)[];

  constructor() {
    this.casas = Array(9).fill(null);
  }

  jogar(posicao: number, jogador: string): boolean {
    if (this.casas[posicao] !== null) return false;

    this.casas[posicao] = jogador;
    return true;
  }

  getCasas() {
    return this.casas;
  }

  verificarVencedor(): string | null {
    const vitorias = [
      [0,1,2],[3,4,5],[6,7,8],
      [0,3,6],[1,4,7],[2,5,8],
      [0,4,8],[2,4,6]
    ];

    for (const [a,b,c] of vitorias) {
      if (
        this.casas[a] &&
        this.casas[a] === this.casas[b] &&
        this.casas[b] === this.casas[c]
      ) {
        return this.casas[a];
      }
    }

    return null;
  }

  verificarEmpate(): boolean {
    return this.casas.every(c => c !== null);
  }

  resetar() {
    this.casas = Array(9).fill(null);
  }
}