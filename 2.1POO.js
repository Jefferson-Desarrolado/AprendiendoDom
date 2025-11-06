class Persona{
    constructor(nombre,apellido){
        this.nombre=nombre;
        this.apellido=apellido;
    }
    Saludar() {
        console.log("soy un estudiante "+this.nombre);
    }
}
class Estudiante extends Persona
{
    constructor(nombre,apellido,curso,paralelo){
        super(nombre,apellido);
        this.curso=curso;
        this.paralelo=paralelo;
    }
    Saludar(){
        
    }
}