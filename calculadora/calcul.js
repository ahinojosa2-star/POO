
function cambioOpcion(){

    document.getElementById("triangulo").style.display = "none";
    document.getElementById("esfera").style.display = "none";
    document.getElementById("convertirDolar").style.display = "none";

    let opcion = document.getElementById("selecionaCalculo").value;

    if(opcion == "triangulo"){
        document.getElementById("triangulo").style.display = "block";
    }

    if(opcion == "esfera"){
        document.getElementById("esfera").style.display = "block";
    }

    if(opcion == "convertirDolar"){
        document.getElementById("convertirDolar").style.display = "block";
    }
}


function calcular(){

    let opcion = document.getElementById("selecionaCalculo").value;

    if(opcion == "triangulo"){
        let b = document.getElementById("base").value;
        let h = document.getElementById("altura").value;
        let area = b*h/2;
        document.getElementById("resultado").innerHTML = "Área = " + area;
    }

    if(opcion == "esfera"){
        let r = document.getElementById("radio").value;
        let volumen = 4/3 * Math.PI * r*r*r;
        document.getElementById("resultado").innerHTML = "Volumen = " + volumen;
    }

    if(opcion == "convertirDolar"){
        let p = document.getElementById("pesos").value;
        let t = document.getElementById("tipoCambio").value;
        let dolares = p/t;
        document.getElementById("resultado").innerHTML = "Dólares = " + dolares;
    }

    if(opcion == ""){
        document.getElementById("resultado").innerHTML = "Selecciona una opción";
    }
}