let arraycadena=["hola","como","estas"];
let nuevacadena=arraycadena.join(" ");
console.log(nuevacadena);

//metodos
//1.POP--->Elimina el ultimo
//2.PUSH-->Agrega al ultimo 
//3.shift-->elimina el primero 
//4.unshift-->agrega al primero


let numeros=[2,3,4,5,6,7];
let sumacdauno=numeros.map((i)=>i+1);
sumacdauno.forEach(element => {
    console.log(element);
});
console.log("-------------")
let cadenas=["manzana","pera","oro"];
let conA=cadenas.filter((i)=>i.includes("a"));
conA.forEach((i)=>{console.log(i);});