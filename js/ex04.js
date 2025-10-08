/** * 4- Varias funções, crie uma função que leia 3 valores digitados pelo usuário, chame a multiplicação dos valores e retorne para quem 
 * chamou, crie uma função para apresentar na tela. Os parametros devem ser passados pela função. */
function lerValores(){
    alert("Ex 4")
    var n1 = parseInt((prompt("Digite o primeiro valor:")))
    var n2 = parseInt((prompt("Digite o segundo valor:")))
    var n3 = parseInt((prompt("Digite o terceiro valor:")))
    return [n1, n2, n3];
}
function multiplicar(n1, n2, n3){
    var r = n1 * n2 * n3
    return(r)
}
function exibir(result){
    alert("O resultado é: " + result)   
}
var valores = lerValores()
var resultado = multiplicar(valores[0], valores[1], valores[2])
exibir(resultado)