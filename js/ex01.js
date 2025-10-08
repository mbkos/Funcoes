/** * 1- Crie uma função sem parametros e sem retorno, que leia 3 valores digitados pelo usuário e realize a multiplicação dos valores e apresente na tela */
function ex_1(){
    alert("Ex 1")
    var n1, n2, n3, r
    n1 = parseInt(prompt("Digite o primeiro numero: "))
    n2 = parseInt(prompt("Digite o segundo numero: "))
    n3 = parseInt(prompt("Digite o terceiro numero: "))
    r= n1* n2* n3
    alert("O resultado é: "+ r)
}
ex_1()