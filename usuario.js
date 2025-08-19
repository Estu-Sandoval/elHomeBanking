import Cuenta from './cuenta.js'

class Usuario{
    #username; #password; #misCuentas;
    constructor(nombreUsu,contrasena,primeraCuenta){
        this.#username = nombreUsu;
        this.#password = contrasena;
        if(primeraCuenta instanceof Cuenta && primeraCuenta){
            this.#misCuentas.push(primeraCuenta);
        }
    }

    get username(){
        return this.#username;
    }

    get password(){
        return this.#password;
    }

    get misCuentas(){
        return this.#misCuentas;
    }

    set password(nuevaContrasena){
        this.#password = nuevaContrasena;
    }

    addAcount(cuenta){
        if(cuenta instanceof Cuenta){
            this.#misCuentas.push(cuenta)
        }
        else{
            alert("cuenta debe ser una instancia de la clase Cuenta")
        }
    }
}

export default Usuario;