let idade = parseInt(prompt("Digite sua idade:"));

if (idade < 16) {
   console.log("Não pode votar.");
} else if ((idade >= 16 && idade < 18) || idade > 70) {
   console.log("Voto opcional.");
} else {
    console.log("Voto obrigatório.");
}