let cadena="holacomoestas";
console.log(cadena.length);
//propiedad lenght
//metodo 1.split divide 
//metodo 2.replace remplaza
//metodo 3.endswith =>bool si existe 
//metodo 4.Substr extrae caracteres
//metodo 5.trim espacios 
//metodo 6.indexof encuntra la posicion apartir de un caracter =>number


let correo="   jeferson@alvarez.com  ";
let sinespacios=correo.trim();

let abecedario="a,b,c,d,e";
let arraysplit=abecedario.split(",");
for(let i of arraysplit){
    console.log("array----"+i);
}

let silabas="sa se so si lo";
let nuevaactualizada=silabas.replace("lo","su");
console.log(nuevaactualizada);


let cedula="185465452";
let contra=cedula.substring(0,3);
console.log(contra);

let unionfrase="hola como estas";
let posiciondecomo=unionfrase.indexOf("como");
console.log(posiciondecomo);

let imagen="imagen.png";
if(imagen.endsWith(".png")){
    console.log("es una imagen");

}else{
    console.log("no es una imagen");
}
