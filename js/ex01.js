/** * 1- Crie uma função sem parametros e sem retorno, que leia 3 valores digitados pelo usuário e realize a multiplicação dos valores e apresente na tela */
function ex_1(){
    var n1, n2, n3, r
    n1 = parseInt(prompt("Digite para a multiplicação: "))
    n2 = parseInt(prompt("Digite para a multiplicação: "))
    n3 = parseInt(prompt("Digite para a multiplicação: "))
    r= n1* n2* n3
    alert("O resultado é: "+ r)
}
ex_1()