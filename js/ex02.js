/**2- Com parametro e sem retorno, crie um função que leia 3 valores digitados pelo usuário e realize a multiplicação dos valores e apresente na tela. 
 * Os parametros devem ser passados pela função
*/
function multi_2(n1, n2, n3){
    alert("Ex 2")
    var r= n1* n2 * n3
    alert("O resultado é " + r)
}
multi_2(parseInt(prompt("Digite o primeiro numero: ")), 
parseInt(prompt("Digite o segundo numero: ")), parseInt(prompt("Digite o segundo numero: ")))