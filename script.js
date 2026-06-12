function mostrarMensagem() {
    alert("A tecnologia ajuda a agricultura a crescer preservando a natureza!");
}

let agua = 0;
let producao = 0;
let carbono = 0;

const contador = setInterval(() => {

    if (agua < 75) {
        agua++;
        document.getElementById("agua").innerHTML = agua;
    }

    if (producao < 90) {
        producao++;
        document.getElementById("producao").innerHTML = producao;
    }

    if (carbono < 60) {
        carbono++;
        document.getElementById("carbono").innerHTML = carbono;
    }

    if (
        agua === 75 &&
        producao === 90 &&
        carbono === 60
    ) {
        clearInterval(contador);
    }

}, 30);

function calcularImpacto() {

    let arvores =
        document.getElementById("arvores").value;

    let carbono = arvores * 21;

    document.getElementById("resultado")
        .innerHTML =
        `Essas árvores podem absorver aproximadamente ${carbono} kg de CO₂ por ano.`;
}