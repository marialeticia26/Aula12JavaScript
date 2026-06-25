//addEventListener()
let botao = document.getElementById("botao")
botao.addEventListener("click", 
function(){
    alert("Você clicou!")
})

//Eventos de Teclado
let campo =
document.getElementById("nome");

campo.addEventListener("keyup", function(){

    console.log(campo.value);

});

//classList
elemento.classList