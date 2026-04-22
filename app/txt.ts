import { JogoDaVelha } from "./JogoDaVelha";

const jogo = new JogoDaVelha();

console.log("Iniciando jogo...");

jogo.jogar(0);
console.log(jogo.getTabuleiro());

jogo.jogar(4);
console.log(jogo.getTabuleiro());

jogo.jogar(1);
console.log(jogo.getTabuleiro());

jogo.jogar(8);
console.log(jogo.getTabuleiro());

jogo.jogar(2);
console.log(jogo.getTabuleiro());