document.getElementById("btnNome").addEventListener("click", function() {
    let nome = prompt("Digite seu nome:");
    document.getElementById("saida1").innerText = `Olá, ${nome}! Estou fazendo a prova parcial.`;
});

document.getElementById("btnCidadeIdade").addEventListener("click", function() {
    let cidade = prompt("Digite o nome da sua cidade:");
    let idade = prompt("Digite sua idade:");
    document.getElementById("saida2").innerText = `Você mora em ${cidade} e tem ${idade} anos.`;
});

document.getElementById("btnSomar").addEventListener("click", function() {
    let n1 = Number(document.getElementById("n1").value);
    let n2 = Number(document.getElementById("n2").value);
    document.getElementById("saida3").innerText = `A soma de ${n1} + ${n2} é ${n1 + n2}`;
});

document.getElementById("btnSubtrair").addEventListener("click", function() {
    let n1 = Number(document.getElementById("n1").value);
    let n2 = Number(document.getElementById("n2").value);
    document.getElementById("saida3").innerText = `A subtração de ${n1} - ${n2} é ${n1 - n2}`;
});

document.getElementById("btnMultiplicar").addEventListener("click", function() {
    let n1 = Number(document.getElementById("n1").value);
    let n2 = Number(document.getElementById("n2").value);
    document.getElementById("saida3").innerText = `A multiplicação de ${n1} × ${n2} é ${n1 * n2}`;
});

document.getElementById("btnDividir").addEventListener("click", function() {
    let n1 = Number(document.getElementById("n1").value);
    let n2 = Number(document.getElementById("n2").value);
    if (n2 === 0) {
        document.getElementById("saida3").innerText = "Erro: divisão por zero!";
    } else {
        document.getElementById("saida3").innerText = `A divisão de ${n1} ÷ ${n2} é ${(n1 / n2).toFixed(2)}`;
    }
});

document.getElementById("btnVerificarIdade").addEventListener("click", function() {
    let idade = Number(document.getElementById("idade").value);
    if (idade >= 18) {
        document.getElementById("saida4").innerText = "Você é maior de idade.";
    } else {
        document.getElementById("saida4").innerText = "Você é menor de idade.";
    }
});

document.getElementById("btnMostrarCargos").addEventListener("click", function() {
    let cargos = ["Analista", "Desenvolvedor", "Gerente", "Designer", "Testador"];
    let listaHTML = "<ul>";
    for (let i = 0; i < cargos.length; i++) {
        listaHTML += `<li>${cargos[i]}</li>`;
    }
    listaHTML += "</ul>";
    document.getElementById("saida10").innerHTML = listaHTML;
});
