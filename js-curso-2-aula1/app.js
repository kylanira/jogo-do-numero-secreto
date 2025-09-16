let listaDeNumerosSorteados = [];
let numeroLimite = 10;
let numeroSecreto = gerarNumeroAleatorio(); 
let tentativas = 1;

function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag)
campo.innerHTML = texto; 
responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2});


}

function exibirMensagemInicial() {

    exibirTextoNaTela('h1','jogo do número secreto');
    exibirTextoNaTela('p', 'Você Descobriu o Número Secreto!');
}

exibirMensagemInicial()

function verificarChute() {
    let chute = document.querySelector('Input').value;
    
if (chute == numeroSecreto){
    exibirTextoNaTela('h1', 'acertou')
    let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
    let mensagemTentativas = `Você Descobriu o número secreto com ${tentativas} ${palavraTentativa}!`;
    exibirTextoNaTela('p', mensagemTentativas);
    document.getElementById('reiniciar').removeAttribute('disabled');
} else {
 if(chute > numeroSecreto){
    exibirTextoNaTela('p', 'O Número Secreto é Menor');
 }else {
    exibirTextoNaTela('p', 'O Número Secreto é Maior');
 }
tentativas++;
limparCampo();

}

}

function gerarNumeroAleatorio() {
    let NumeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;
if (quantidadeDeElementosNaLista == numeroLimite) {
    listaDeNumerosSorteados = [];
}

if (listaDeNumerosSorteados.includes(NumeroEscolhido)) {
    return gerarNumeroAleatorio();
}else {
    listaDeNumerosSorteados.push(NumeroEscolhido);
    console.log(listaDeNumerosSorteados)
    return NumeroEscolhido;

}
    
}

function limparCampo() {

chute = document.querySelector('input');
chute.value = '';

}

function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirTextoNaTela('h1','jogo do número secreto');
    exibirTextoNaTela('p', 'Você Descobriu o Número Secreto!'); 
    exibirMensagemInicial()
    document.getElementById('reiniciar'). setAttribute('disabled',true);
}