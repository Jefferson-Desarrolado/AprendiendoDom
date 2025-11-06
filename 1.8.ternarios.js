//clase padre Persona :Estudiante

class Persona {
    #sexo
    constructor(nombre,apellido,sexo){
        this._nombre=nombre;
        this._apellido=apellido;
        this.#sexo=sexo;
    }
    get nombre(){
        return this._nombre;
    }
    set nombre(valor){
        this._nombre=valor;
    }
     get apellido(){
        return this._apellido;
    }
    set apellido(valor){
        this._apellido=valor;
    }
    hablar(){
        console.log("son una persona mi nombre es : "+this.nombre);
    }
}
class Estudiante extends Persona{
    constructor(curso,paralelo,nombre,apellido,sexo){
        super(nombre,apellido,sexo);
        this._curso=curso;
        this._paralelo=paralelo;

    }
    get curso(){
        return this._curso;
    }
    set curso(valor){
        this.curso=valor;
    } get paralelo(){
        return this._paralelo;
    }
    set paralelo(valor){
        this.paralelo=valor;
    }
    hablar(){
        super.hablar();
        console.log("soy estudiante de "+this.curso)
    }
}