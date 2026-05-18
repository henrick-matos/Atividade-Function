// Atividade 1 Cm para Metros
/*function conversao(n1){
    return  n1 / 100
}
console.log(conversao(50))
*/

//Atividade 2 Real para Dolar
/*function conversao(n1){
    return n1 * 5.06
}
console.log(conversao(50))
*/

//Atividade 3 maior
/*function maior(n1,n2){
    if(n1 > n2){
        return("Seu Numero "+n1+" é maior que "+n2)
    }else{
        return("O maior numero é "+n2)
    }
}
 
console.log(maior(30, 55))
*/

//Atividade 4 temperatura
/*function conversao(fahrenheit) {
    return (fahrenheit - 32) * 5 / 9;
}
 
console.log(conversão(100))
*/

//Atividade 5 Login
function valida(usuario,senha){
    if(usuario == "carlos" && senha == "12345"){
        return("Seu Usuario e senha está correto")
    }else{
        return("Usuario não encontrado")
    }
}
 
console.log(valida("carlos", "12345"))
 