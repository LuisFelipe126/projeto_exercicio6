function converter() {
    const reais = parseFloat(document.getElementById("reais").value);
    const cotacao = parseFloat(document.getElementById("cotacao").value);

    const dolar = reais / cotacao;

    document.getElementById("resultado").textContent =
        "Valor em Dólar: $" + dolar.toFixed(2);
}
