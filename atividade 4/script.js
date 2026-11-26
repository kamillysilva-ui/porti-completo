let numero
let resultado

function parouimpar(){
    numero = Number(prompt("informe um número"));

    resultado = numero % 2;

    if (resultado == 0){
        alert("O numero " + numero + "é PAR.");
    }else{
        alert("O numero " + numero + "é íMPAR");
    }
}