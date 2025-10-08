/**3- Com parametro e retorno, crie um fiunção que leia 3 valores digitados pelo usuário e realize a multiplicação dos valores e retorne para quem 
 * chamou e apresente na tela. Os parametros devem ser passados pela função. */
function multi_3(n1, n2, n3){
    var s= n1* n2 * n3
    return(s)
}
alert("Ex 3")
var resultado_multi
resultado_multi = multi_3(parseInt(prompt("Digite o primeiro numero: ")), 
parseInt(prompt("Digite o segundo numero: ")), parseInt(prompt("Digite o terceiro numero: ")))
alert(resultado_multi)