let numero=prompt("ingresa tu edad ");
let mayor=false;
let menor=false;
for(let i=1;i<=numero;i++){
    if(i==16){
        mayor=true;
    }
}
if(mayor){
    alert("fuiste adolcente")
}else{
    alert("aun no eres adolencte");
}