# Portafolio JS v0.1

## Descripción

Busqué empezar a implementar la parte lógica de mi portafolio, guardando mis datos personales en variables e identificando sus tipos mediante typeof para poder utilizarlos en futuros avances del proyecto.

## ¿Qué hice?

- Creé el archivo js/main.js y lo enlacé con index.html utilizando defer.
- Declaré nueve datos de mi perfil profesional.
- Identifiqué los tipos de datos utilizando typeof.
- Organicé los datos y sus tipos con console.table().
- Creé una tarjeta de presentación utilizando un template literal multilínea.
- Cambié los valores personalizados de px a rem en Tailwind CSS y volví a compilar los estilos.

## Decisiones técnicas

### Variables y constantes

Utilicé const para los datos que no necesitan ser reasignados y let para los datos que pueden cambiar en futuros avances, como los años de práctica y mi disponibilidad.

### Uso de null

Utilicé null porque todavía no tengo una dirección web asignada a la variable sitioWeb y quiero poner intencionalmente la ausencia de ese dato.

No utilicé undefined porque quiero indicar intencionalmente que el dato está vacío.

También aprendí que typeof null devuelve object debido a una particularidad histórica de JavaScript, aunque null es un tipo de dato primitivo.

### Presentación de los datos

Utilicé console.table() para mostrar mis datos y sus respectivos tipos de una manera más organizada y legible.

Con un template literal multilínea pude construir la tarjeta de presentación en un solo console.log(), sin necesidad de concatenar textos.

## ¿Cómo lo probé?

Ejecuté el archivo main.js desde la terminal utilizando Node.js para verificar que la tabla y la tarjeta de presentación funcionaran correctamente.

```bash
node js/main.js
```

También abrí el portafolio con Live Server y revisé la consola del navegador para comprobar que JavaScript cargara sin errores.

## Evidencias

### Ejecución desde la terminal

![Perfil profesional en terminal](screenshots/screenshots-js/img_terminal.png)

### Ejecución desde el navegador

![Perfil profesional en navegador](screenshots/screenshots-js/img_navegador.png)

## Autor

Juan David Henao Jaramillo