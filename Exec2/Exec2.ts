import read = require("readline-sync");

let ordenador = new Set<Number>([2, 5, 1, 3, 4, 9, 7, 8, 10, 6]);

console.log("Valores disponiveis no set: ");
for (let valor of ordenador) {
  console.log(valor);
}

let n1 = read.questionInt("Digite o número que você deseja encontrar: ");

if (ordenador.has(n1)) {
  console.log(`O numero ${n1} foi encontrado!`);
} else {
  console.log(`O numero ${n1} não foi encontrado!`);
}
