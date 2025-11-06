let edad=prompt("ingresa tu edad");
if(edad<=18){
    alert("menor de edad");
}else{
    alert("humano")
}
let dia=prompt("dia de la semana");
switch(dia){
    case 'lunes':
        alert("dia lunes");
        break;
    default:
        alert("chaos");
}
let numero=prompt("ingrese un numero");
while(numero<0){
    let numero=prompt("ingrese un numero");
    if(numero>0){
        alert("gracias ese si es");
        break;
    }else{
        let numero=prompt("ingrese un numero");
    }
}
