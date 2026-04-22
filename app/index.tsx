import Board from "@/components/Board";
import { JogoDaVelha } from "@/game/JogoDaVelha";
import style from "@/style";
import { useState } from "react";
import { Pressable, Text, useWindowDimensions, View } from "react-native";

export default function Index() {
  const { width } = useWindowDimensions();
  const tamanho = Math.floor((Math.min(width, 400) - 20) / 3);

  // 🔥 JOGO OO
  const [jogo] = useState(new JogoDaVelha());

  // 🔥 ESTADO VINDO DO JOGO
  const [estado, setEstado] = useState(jogo.getEstado());

  // 🔥 UI (isso pode ficar no React)
  const [placar, setPlacar] = useState({ X: 0, O: 0 });

  function handlePress(indice: number) {
    if (estado.vencedor || estado.empate) return;

    // 👉 joga usando a classe
    jogo.jogar(indice);

    const novoEstado = jogo.getEstado();
    setEstado({ ...novoEstado });

    if (novoEstado.vencedor) {
      setPlacar(prev => ({
        ...prev,
        [novoEstado.vencedor!]: prev[novoEstado.vencedor!] + 1
      }));
    }
  }

  function reiniciar() {
    jogo.resetar();
    setEstado(jogo.getEstado());
  }

  function getMensagem(): string {
    if (estado.vencedor) return `Jogador ${estado.vencedor} venceu! 🎉`;
    if (estado.empate) return "Empate! 🤝";
    return `Vez do jogador ${estado.jogadorAtual}`;
  }

  return (
    <View style={style.container}>
      <Text>X: {placar.X} | O: {placar.O}</Text>

      <Text style={style.title}>Jogo da Velha</Text>
      <Text style={style.status}>{getMensagem()}</Text>

      <Board
        tabuleiro={estado.tabuleiro}
        tamanho={tamanho}
        aoPresionar={handlePress}
      />

      <Pressable style={style.button} onPress={reiniciar}>
        <Text style={style.buttonText}>Reiniciar</Text>
      </Pressable>
    </View>
  );
}