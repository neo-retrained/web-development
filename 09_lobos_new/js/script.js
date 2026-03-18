$(document).ready(function(){
/*el método hover() de jQuery, que utilizo a continuación, tiene dos funciones asociadas. w3c schools las denomina inFunction y outFunction. la primera indica qué va a ocurrir cuando el pointer pasa por encima del elemento seleccionado, y outFunction revierte esa función, en el caso de lo que queramos sea que el efecto aplicado desaparezca, que es más habitual.*/ 
  $("#nav_side a").hover(function(){
    $("#nav_side li").css({"border-bottom": "1px solid black"});
  },
  function(){
    $("#nav_side li").css({"border-bottom": "none"});
  });
});