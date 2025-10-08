/**Em java: public static void nome(parametros){} */

/**Função sem retorno e sem parâmetro */
function exibir_mensagem(){
    alert("função sem retorno e sem parâmetros")
    var n1, n2, r
    n1=4
    n2=8 
    r=n2-n1
    alert("O resultado da subtração é " + r)
}
exibir_mensagem()



/**FUnção com parâmetros */
function subtrair(n1, n2){
    var r /*as variaveis nao são as mesmas da função exibir_mensagem */
    r= n2-n1
    alert("O resultado da subtração é " + r)
}
var x, y
x=10
y=6
/**Chamando a função e passando valores com variaveis */
subtrair(x, y) 
/**chamando a funcao e passando os valores diretamente */
subtrair(3, 9) 


/**função com parametro e retorno */
function somar(n1, n2){
    var s
    s= n1+n2
    return(s)
}
var resultado_soma
resultado_soma = somar(5, 9)
alert(resultado_soma) 

/**Exercicio de fixação :*/








