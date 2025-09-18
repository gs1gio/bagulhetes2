let nome = prompt("Insira seu nome:");
let idade = parseInt(prompt("Insira sua idade:"));
let estudante = prompt("Você é estudante? (sim/não)").toLowerCase();

let precoFinal;

if (idade < 12) {
  precoFinal = 0;
} else if (idade >= 60) {
  precoFinal = precoNormal * 0.7; 
} else if (estudante === "sim") {
  precoFinal = precoNormal / 2; 
} else {
  precoFinal = precoNormal;
}

console.log(`Ola, ${nome}, o valor do seu ingresso é T${precoFinal.toFixed(2)}`)
