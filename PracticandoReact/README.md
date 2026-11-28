# Segunda Vida: banco de materiales para maquetas

Aplicación hecha con React y Vite para registrar, consultar y gestionar materiales recuperados (cartón, madera, tela y plástico) que pueden reutilizarse para construir maquetas.

Práctica **Practicando React**, Programación de Sistemas Basados en Web (PSBW).

---

## Instalación y ejecución

Requisito: tener instalado [Node.js](https://nodejs.org/) (incluye `npm`).

```bash
# 1. Clonar el repositorio
git clone https://github.com/nael09/PSBW.git

# 2. Entrar a la carpeta del proyecto
cd PSBW/PracticandoReact

# 3. Instalar las dependencias
npm install

# 4. Ejecutar en modo desarrollo
npm run dev
```

Después abre en el navegador la dirección que muestra la terminal (normalmente `http://localhost:5173`).

---

## Estructura del proyecto

```
PracticandoReact/
├── src/
│   ├── components/
│   │   ├── Encabezado.jsx          Título de la aplicación
│   │   ├── Resumen.jsx             Totales y mensajes condicionales (Ej. 7)
│   │   ├── FormularioMaterial.jsx  Registro con validación (Ej. 3)
│   │   ├── Filtros.jsx             Búsqueda y filtros (Ej. 4)
│   │   ├── ListaMateriales.jsx     Genera las tarjetas con map (Ej. 2)
│   │   ├── TarjetaMaterial.jsx     Tarjeta de cada material (Ej. 2, 5 y 6)
│   │   └── DetalleMaterial.jsx     Detalle del material seleccionado (Ej. 5)
│   ├── data/materiales.js          Seis materiales iniciales y categorías (Ej. 1)
│   ├── utils/materiales.js         Funciones auxiliares (Ej. 1)
│   ├── App.jsx                     Componente coordinador: estado y lógica
│   ├── App.css                     Estilos
│   └── main.jsx                    Punto de entrada
├── index.html
├── package.json
└── package-lock.json
```

---

## Ejercicio 1 · Datos y diferentes formas de función

**¿Qué hace y en qué archivos está?**
Define los seis materiales iniciales y las tres funciones auxiliares.
- `src/data/materiales.js`: arreglo `materialesIniciales` (6 materiales en 4 categorías) y arreglo `categorias`.
- `src/utils/materiales.js`: funciones `describirMaterial`, `estaDisponible` y `normalizarTexto`.

**¿Qué conceptos utilicé?**
- `export` de arreglos y funciones.
- Función declarada con `function` (`describirMaterial`).
- Función flecha con retorno implícito (`estaDisponible`).
- Función flecha con bloque y `return` explícito (`normalizarTexto`).
- Desestructuración de parámetros, template literals, `trim()` y `toLowerCase()`.

**¿Qué datos recibe y qué resultado produce?**
- `describirMaterial(material)` recibe un material y devuelve `"Nombre (Ubicación)"`. Se usa en `DetalleMaterial.jsx`.
- `estaDisponible(material)` recibe un material y devuelve `true` si no está reservado. Se usa en la tarjeta, en el detalle, en el filtro "Solo disponibles" y en el resumen.
- `normalizarTexto(texto)` recibe un texto y lo devuelve sin espacios al inicio y al final, y en minúsculas. Se usa en la búsqueda y en la validación de duplicados.

**¿Qué dificultad encontré y cómo la resolví?**
Al crear las carpetas, mkdir falló porque PowerShell usa comas.
npm run dev falló por ejecutarlo en PSWB en lugar de PracticandoReact.
Al conectar con GitHub, pegaste solo la URL sin git remote add origin.
La página quedó en blanco porque un fragmento de código estaba fuera de lugar en App.jsx. Lo resolviste reemplazando el archivo completo y revisando la consola con F12.

**¿Utilicé inteligencia artificial?** Sí.
- Le pedí ayuda con errores de terminal: mkdir en PowerShell, npm run dev en la carpeta
  equivocada y git remote add origin.

  **Cómo funciona:**
App.jsx es el componente que coordina todo: guarda en su estado el arreglo de materiales,
los filtros y el id del material seleccionado. Los demás componentes reciben datos y
funciones por props; por ejemplo, la tarjeta no cambia el material, solo llama a
onCambiarDisponibilidad(id) y App crea un arreglo nuevo con map

---

## Ejercicio 2 · Interfaz dividida en componentes

**¿Qué hace y en qué archivos está?**
Divide la interfaz en componentes: `Encabezado`, `FormularioMaterial`, `Filtros`, `ListaMateriales`, `TarjetaMaterial` y `DetalleMaterial`, todos en `src/components/`. `App.jsx` es el componente coordinador: guarda el arreglo de materiales en su estado y lo reparte por props.

**¿Qué conceptos utilicé?**
- Componentes funcionales y composición.
- Props y desestructuración de props (`function TarjetaMaterial({ material, ... })`).
- `map` para generar las tarjetas, con `key={material.id}`, que es una key estable (no el índice).
- `useState` en `App` para el arreglo de materiales.
- Funciones enviadas por props para que los hijos soliciten cambios sin modificar las props.

**¿Qué datos recibe y qué resultado produce?**
`ListaMateriales` recibe el arreglo de materiales (ya filtrado) y produce una `TarjetaMaterial` por cada uno. Cada tarjeta recibe un `material` y muestra nombre, categoría, ubicación y disponibilidad.

**¿Qué dificultad encontré y cómo la resolví?**

**¿Utilicé inteligencia artificial?** Sí.

---

## Ejercicio 3 · Formulario controlado y validación

**¿Qué hace y en qué archivos está?**
Permite registrar un material nuevo con validación. Está en `src/components/FormularioMaterial.jsx`; la función que lo agrega al estado es `agregarMaterial` en `src/App.jsx`.

**¿Qué conceptos utilicé?**
- Campos controlados: cada `input` y el `select` toman su `value` del estado y lo actualizan con `onChange`.
- `e.preventDefault()` para evitar la recarga de la página.
- `trim()` para rechazar campos vacíos o con solo espacios.
- `some()` con `normalizarTexto` para detectar duplicados de nombre **y** ubicación sin distinguir mayúsculas ni espacios.
- `Date.now()` para crear un `id` único.
- Spread (`[...prev, nuevoMaterial]`) para agregar sin modificar el arreglo original.
- Renderizado condicional con `&&` para mostrar los mensajes de error y de confirmación (sin `alert()`).

**¿Qué datos recibe y qué resultado produce?**
Recibe por props el arreglo `materiales` (solo para revisar duplicados) y la función `onAgregar`. Si los datos son válidos, agrega un material con `reservado: false`, limpia el formulario y muestra una confirmación. Si hay error, muestra el mensaje y conserva lo que el usuario escribió.

Ejemplo: si existe "Cartón corrugado" en "Estante A", registrar " cartón corrugado " en "ESTANTE A" se rechaza; en "Estante Z" sí se registra.

**¿Qué dificultad encontré y cómo la resolví?**

**¿Utilicé inteligencia artificial?** Sí.

---

## Ejercicio 4 · Búsqueda y filtros combinados

**¿Qué hace y en qué archivos está?**
Permite buscar por nombre, filtrar por categoría y mostrar solo los materiales disponibles, todo al mismo tiempo. Los controles están en `src/components/Filtros.jsx`; el estado de los filtros y el cálculo de `materialesFiltrados` están en `src/App.jsx`. El mensaje "No hay materiales que coincidan con los filtros" está en `ListaMateriales.jsx`.

**¿Qué conceptos utilicé?**
- Estado para cada filtro (`busqueda`, `categoriaFiltro`, `soloDisponibles`).
- `filter` con tres condiciones unidas con `&&`.
- `includes()` para reconocer fragmentos en cualquier posición del nombre.
- `e.target.checked` para la casilla.
- Valores derivados: la lista filtrada se calcula en cada render y no se guarda en el estado.

**¿Qué datos recibe y qué resultado produce?**
Recibe el arreglo completo `materiales` y los tres valores de filtro, y produce un **arreglo nuevo** `materialesFiltrados`. El botón "Limpiar filtros" regresa los controles a su valor inicial y vuelven a mostrarse todos los materiales.

**¿Qué dificultad encontré y cómo la resolví?**

**¿Utilicé inteligencia artificial?** Sí.

---

## Ejercicio 5 · Consulta de detalle con find

**¿Qué hace y en qué archivos está?**
Al presionar "Ver detalle", muestra todos los datos del material. El botón está en `TarjetaMaterial.jsx`; el estado `seleccionadoId` y el `find` están en `App.jsx`; la presentación está en `DetalleMaterial.jsx`.

**¿Qué conceptos utilicé?**
- Estado que guarda **solo el id** del material seleccionado (`null` si no hay selección).
- `find` sobre el arreglo **completo** (no el filtrado), para que el detalle siga visible aunque un filtro oculte la tarjeta.
- Renderizado condicional con tres casos: sin selección, id que ya no existe y material encontrado.

**¿Qué datos recibe y qué resultado produce?**
`DetalleMaterial` recibe `seleccionadoId`, el `material` encontrado (o `undefined`) y `onCerrar`. Muestra "Selecciona un material para consultar sus datos", el aviso de que el material ya no existe, o todos los datos del material con un botón para cerrar.

**¿Qué dificultad encontré y cómo la resolví?**
**¿Utilicé inteligencia artificial?** Sí.

---

## Ejercicio 6 · Reservar y liberar sin modificar el estado directamente

**¿Qué hace y en qué archivos está?**
Cada tarjeta tiene un botón "Reservar" o "Liberar". El botón está en `TarjetaMaterial.jsx` y la función `cambiarDisponibilidad` en `App.jsx`.

**¿Qué conceptos utilicé?**
- `map` para crear un arreglo nuevo.
- Spread (`{ ...material, reservado: !material.reservado }`) para crear un objeto nuevo solo para el material modificado.
- Actualización con el estado anterior (`setMateriales((prev) => ...)`).
- Ternario para el texto del botón.

**¿Qué datos recibe y qué resultado produce?**
Recibe el `id` del material y produce un arreglo nuevo donde solo ese material cambia su propiedad `reservado`. Se actualizan la tarjeta, el detalle (si está seleccionado), el filtro "Solo disponibles" y el resumen.

Caso comprobado: con "Solo disponibles" activado, al reservar un material su tarjeta desaparece; al desactivar el filtro vuelve a aparecer y se puede liberar.

**¿Qué dificultad encontré y cómo la resolví?**

**¿Utilicé inteligencia artificial?** Sí.

---

## Ejercicio 7 · Resumen y mensajes según el estado

**¿Qué hace y en qué archivos está?**
Muestra el total de materiales, los disponibles, los reservados y la cantidad de resultados de los filtros. Los valores se calculan en `App.jsx` y se muestran en `src/components/Resumen.jsx`.

**¿Qué conceptos utilicé?**
- Valores derivados: los totales se calculan con `length` y `filter` en cada render; no hay contadores en el estado.
- Operador ternario para alternar entre "Se muestran todos los materiales." y "Se muestran X de Y materiales.".
- Expresión con `&&` para mostrar un aviso cuando no hay materiales disponibles.

**¿Qué datos recibe y qué resultado produce?**
`Resumen` recibe `total`, `disponibles`, `reservados` y `resultados`, y muestra esos números con los mensajes condicionales. Se actualiza solo después de registrar, reservar, liberar o filtrar.

**¿Qué dificultad encontré y cómo la resolví?**

**¿Utilicé inteligencia artificial?** Sí.

---

## Ejercicio 8 · Persistencia con JSON y useEffect

**¿Qué hace y en qué archivos está?**
Guarda los materiales en `localStorage` para que no se pierdan al recargar, e incluye el botón "Restablecer datos iniciales". Todo está en `src/App.jsx` (función `cargarMateriales`, el `useEffect` y la función `restablecerDatos`).

**¿Qué conceptos utilicé?**
- `localStorage.getItem` y `setItem` con la llave `segunda-vida-materiales`.
- `JSON.stringify` para guardar y `JSON.parse` para recuperar.
- Inicialización perezosa: `useState(cargarMateriales)`.
- `useEffect` con dependencia `[materiales]`.
- `key` en `FormularioMaterial` para reiniciar sus campos y mensajes al restablecer.

**¿Qué datos recibe y qué resultado produce?**
Al iniciar, lee lo guardado; si no existe, usa los seis materiales iniciales. Cada vez que cambia el arreglo, lo guarda. "Restablecer" regresa los seis materiales originales disponibles, elimina los agregados y limpia la selección, los filtros y los mensajes; el resultado se conserva al recargar.

Para evitar sobrescribir los datos guardados con el arreglo inicial, el estado se inicializa **leyendo `localStorage` desde el primer render**. Así, cuando el `useEffect` guarda por primera vez, guarda lo mismo que se leyó.

**¿Qué dificultad encontré y cómo la resolví?**

**¿Utilicé inteligencia artificial?** Sí.

---

## Preguntas adicionales

### ¿Qué información llega mediante props y cuál se conserva en estado?

**En estado (en `App.jsx`):** el arreglo `materiales`, los filtros (`busqueda`, `categoriaFiltro`, `soloDisponibles`), el `seleccionadoId` y `versionFormulario`. `FormularioMaterial` tiene su propio estado para los campos y los mensajes.

**Por props:** los hijos reciben datos para mostrar (`materiales` filtrados, `material`, totales del resumen, valores de los filtros) y funciones para solicitar cambios (`onAgregar`, `onVerDetalle`, `onCambiarDisponibilidad`, `onCerrar`, `onLimpiar`). Los hijos nunca modifican sus props.

### ¿Por qué filtrar no debe eliminar materiales del arreglo original?

Porque los filtros son temporales. Si se borraran materiales del estado al filtrar, al limpiar los filtros esos materiales ya no existirían y se perderían también de `localStorage`. Por eso `filter` crea un arreglo nuevo solo para mostrar, y `materiales` se conserva completo para el resumen, el detalle y la validación de duplicados.

### ¿Por qué actualizar el estado requiere crear nuevos arreglos u objetos?

React decide si debe volver a renderizar comparando la referencia del estado anterior con la del nuevo. Si se modifica el mismo arreglo (por ejemplo con `push` o con `material.reservado = true`), la referencia no cambia y React puede no detectar el cambio. Además, modificar el original podría alterar otros datos que comparten ese objeto, como `materialesIniciales`. Con `map`, spread y `filter` se crean copias nuevas y el cambio es predecible.

### ¿Qué hace el useEffect de persistencia y de qué depende?

Después de cada render en el que cambió `materiales`, convierte el arreglo a texto con `JSON.stringify` y lo guarda en `localStorage`. Depende únicamente de `[materiales]`: cambiar un filtro o seleccionar un material no lo ejecuta.

### ¿Por qué la aplicación puede cambiar su interfaz sin recargar y por qué eso no significa que tenga un servidor propio?

React mantiene la interfaz en el navegador: cuando cambia el estado, vuelve a ejecutar los componentes y actualiza solo las partes del DOM que cambiaron, sin pedir una página nueva. Todo ocurre en JavaScript del lado del cliente.

Eso no significa que haya un servidor propio: `npm run dev` solo levanta el servidor de desarrollo de Vite, que entrega los archivos al navegador. No hay base de datos ni API; los datos se guardan en `localStorage`, que es almacenamiento local de cada navegador. Por eso las reservas son una simulación: otra persona en otra computadora no vería los mismos datos.

---

## Uso de inteligencia artificial

**Sí utilicé inteligencia artificial** 

**Qué solicité:**
 le pedí guiarme ejercicio por ejercicio con el código comentado.

