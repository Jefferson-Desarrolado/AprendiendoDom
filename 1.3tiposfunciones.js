

//existen tres tipos de funciones

//1. FUNCIONES DECLARATIVVAS 

 let nombre=prompt("Ingresa tu Nombre"); Saludar(nombre);

function Saludar(name){
    return alert("hola amigo --"+name)
}


//2. Funciones Expresada ---Tener en cuenta el orden de como se crea primero se crea
const PesoKg=function(arina){
    const lib=0.45;
    return alert("tu peso en KG es de --"+parseFloat(arina*lib));
}

let peso=prompt("peso en libras");
PesoKg(Number(peso));   

//Allow Function

const funcionallow=(mes)=>{
    switch(Number(mes)){
        case 1:
            alert("enero")
            break;
        case 2:
            break; 
        case 3:
            break;
        case 4:
            break; 
        case 5:
            break;
        case 6:
            break; case 1:
            break;
        case 7:
            break; 
        default:
            alert("no existe");
            break;
    
    }
}
let numeromes=prompt("numero del mes que naciste");
funcionallow(Number(numeromes));

