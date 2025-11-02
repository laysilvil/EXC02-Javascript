function ex11() {
  let n1 = parseFloat(document.getElementById("n1").value);
  let n2 = parseFloat(document.getElementById("n2").value);
  let n3 = parseFloat(document.getElementById("n3").value);
  let media = (n1 + n2 + n3) / 3;
  let msg = "";

  if (media >= 7) msg = "Aprovado!";
  else if (media >= 5) msg = "Recuperação.";
  else msg = "Reprovado.";

  document.getElementById("res11").innerText = `${msg} Média: ${media.toFixed(2)}`;
}

function ex12() {
  let ano = parseInt(document.getElementById("anoNasc").value);
  let idade = 2025 - ano;
  document.getElementById("res12").innerText = (idade >= 16) ? "Pode votar!" : "Não pode votar ainda.";
}

function ex13() {
  let n = parseFloat(document.getElementById("num13").value);
  document.getElementById("res13").innerText = (n >= 10 && n <= 50)
    ? "Está entre 10 e 50." : "Fora do intervalo.";
}

function ex14() {
  let n = parseInt(document.getElementById("num14").value);
  document.getElementById("res14").innerText = (n % 5 == 0)
    ? "Múltiplo de 5." : "Não é múltiplo de 5.";
}

function ex15() {
  let a = parseFloat(document.getElementById("num15a").value);
  let b = parseFloat(document.getElementById("num15b").value);
  let op = document.getElementById("op15").value;
  let res;

  switch(op) {
    case '+': res = a + b; break;
    case '-': res = a - b; break;
    case '*': res = a * b; break;
    case '/': res = a / b; break;
    default: res = "Operação inválida."; break;
  }
  document.getElementById("res15").innerText = `Resultado: ${res}`;
}

function ex16() {
  let preco = parseFloat(document.getElementById("preco").value);
  let final = preco * 0.9;
  document.getElementById("res16").innerText = `Preço com desconto: R$ ${final.toFixed(2)}`;
}

function ex17() {
  let n = parseInt(document.getElementById("num17").value);
  document.getElementById("res17").innerText = (n % 3 == 0 && n % 5 == 0)
    ? "Divisível por 3 e 5." : "Não é divisível por ambos.";
}

function ex18() {
  let idade = parseInt(document.getElementById("idade18").value);
  let faixa = "";
  if (idade <= 12) faixa = "Criança";
  else if (idade <= 17) faixa = "Adolescente";
  else if (idade <= 64) faixa = "Adulto";
  else faixa = "Idoso";
  document.getElementById("res18").innerText = faixa;
}

function ex19() {
  let a = parseFloat(document.getElementById("a19").value);
  let b = parseFloat(document.getElementById("b19").value);
  let c = parseFloat(document.getElementById("c19").value);
  let maior = Math.max(a, b, c);
  let menor = Math.min(a, b, c);
  document.getElementById("res19").innerText = `Maior: ${maior}, Menor: ${menor}`;
}

function ex20() {
  let n = parseFloat(document.getElementById("num20").value);
  document.getElementById("res20").innerText = (n > 0 && n < 100)
    ? "Positivo e menor que 100." : "Condição não satisfeita.";
}
