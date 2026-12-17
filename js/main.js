console.log("Portfolio JS v0.1 loaded");

const nombre = "Juan David Henao"
const rol = "Desarrollador de software"
const ciudad = "medellin"
let añosPractica = 1
let disponible = true 
const correo = "juandasan1432@gmail.com"
const github = "https://github.com/Juandasan72"
const frase = "Disciplina antes que motivación."

// Uso null porque todavía no le he asignado un sitio web.
const sitioWeb = null

console.table({
    Nombre: { valor: nombre, tipo: typeof nombre },
    Rol: { valor: rol, tipo: typeof rol },
    Ciudad: { valor: ciudad, tipo: typeof ciudad },
    "Años de práctica": { valor: añosPractica, tipo: typeof añosPractica },
    Disponible: { valor: disponible, tipo: typeof disponible },
    Correo: { valor: correo, tipo: typeof correo },
    GitHub: { valor: github, tipo: typeof github },
    Frase: { valor: frase, tipo: typeof frase },
    "Sitio web": { valor: sitioWeb, tipo: typeof sitioWeb }
});

console.log(`
========================================
         PERFIL PROFESIONAL
========================================

Nombre: ${nombre}
Rol: ${rol}
Ciudad: ${ciudad}
Años de práctica: ${añosPractica}
Disponible: ${disponible}
Correo: ${correo}
GitHub: ${github}
Sitio web: ${sitioWeb}
Frase: ${frase}

========================================
`);
