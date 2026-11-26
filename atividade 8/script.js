let contasorte = 0;
let contaazar = 0;

function sorte() {
    let min = 1;
    let max = 100;
    let dif = max - min;
    let aleatorio = Math.random ();
    let num = min + Math.trunc(dif *aleatorio);

    let mostrar = document.getElementById('resultado');

    if (num > 50) {
        contasorte++;
        mostrar.innerHTML=`<p>SORTE: ${contasorte} </p><img src="https://superpoderes.fandom.com/wiki/Manipula%C3%A7%C3%A3o_de_Sorte>`;
    }else{
        contaazar++;
        mostrar.innerHTML = `<p>AZAR: ${contaazar} </p><imag src="https://www.jusbrasil.com.br/artigos/a-proibicao-do-jogo-de-azar-no-brasil-parte-2/432773544`;
    }
        
    
}