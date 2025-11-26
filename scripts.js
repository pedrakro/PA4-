$(document).ready(function(){

    let indice = 0;
    const imagenes = $(".banner img");

    setInterval(function(){
        imagenes.eq(indice).removeClass("activo");
        indice = (indice + 1) % imagenes.length;
        imagenes.eq(indice).addClass("activo");
    }, 2500);

});
