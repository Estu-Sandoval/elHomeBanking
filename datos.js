import Cuenta from './cuenta.js'
import Usuario from './usuario.js'

let datos = {
    cuentas:[
        new Cuenta("Antonio Fadelli",500000),
        new Cuenta("Silveira Milo",5000000),
        new Cuenta("Antonio Fadelli",3500000)
    ],
    usuarios:[
        new Usuario("tonyElGordo","CalleFalsa123",''),
        new Usuario("milonga999","12345",'')
    ],
}

datos.usuarios[0].addAcount(datos.cuentas[0]);
datos.usuarios[1].addAcount(datos.cuentas[1]);
datos.usuarios[0].addAcount(datos.cuentas[2]);