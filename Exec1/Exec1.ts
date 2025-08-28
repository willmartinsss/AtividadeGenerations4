let ordenador = ["Azul", "Verde", "Amarelo", "Branco", "Laranja"];
console.log("Lista antes de ser ordenada: ", ordenador);
ordenador.sort();

console.log("Lista ordenada");
for (let i = 0; i < ordenador.length; i++) {
  console.log(ordenador[i]);
}
