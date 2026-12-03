# Plan del proyecto · Inventario del Laboratorio de Innovación Maker

## Problema y objetivo

El laboratorio registra en una libreta sus placas Arduino, sensores, motores y cables. Los componentes están mezclados y al personal le cuesta saber qué hay, cuántas unidades quedan y dónde encontrarlas.

El objetivo es crear una aplicación web local para que el personal del laboratorio pueda **registrar componentes, consultar el inventario, actualizar el stock y eliminar registros**. La información debe conservarse al cerrar y volver a iniciar la aplicación.

## Alcance de la primera versión

| Operación | Qué puede hacer el usuario |
|---|---|
| **Crear** | Dar de alta un componente con descripción, precio, cantidad y categoría. |
| **Consultar** | Ver los ítems con su descripción, precio, cantidad, categoría y estado. |
| **Actualizar** | Corregir la descripción, el precio, la categoría y la cantidad total disponible. |
| **Eliminar** | Dar de baja un ítem o una categoría después de confirmar la acción. |

Los préstamos, el historial de movimientos y las alertas de reposición quedan para futuras versiones.

## Datos del inventario

### Tabla `categorias`

| Campo | Tipo MySQL | Regla |
|---|---|---|
| `id` | `BIGINT UNSIGNED` | Clave primaria autoincremental. |
| `descripcion` | `VARCHAR(100)` | Obligatoria y única dentro de categorías. Ejemplo: Sensores. |
| `abreviatura` | `VARCHAR(12)` | Obligatoria y única. Ejemplo: SEN. |
| `sn_activo` | `TINYINT(1)` | Indicador de actividad. Se inicia en `true`. |

### Tabla `items`

| Campo | Tipo MySQL | Regla |
|---|---|---|
| `id` | `BIGINT UNSIGNED` | Clave primaria autoincremental. |
| `descripcion` | `VARCHAR(150)` | Obligatoria y única dentro de ítems. Ejemplo: Arduino Uno. |
| `precio` | `DECIMAL(12,2)` | Obligatorio. Almacena importes con dos decimales de forma exacta. Laravel debe validar un precio mayor o igual a cero y hasta dos decimales. |
| `cantidad` | `INT UNSIGNED` | Stock total. Entero entre 0 y 4.294.967.295. Valor inicial `0`. |
| `id_categoria` | `BIGINT UNSIGNED` | Clave foránea obligatoria hacia `categorias.id`. |
| `sn_activo` | `TINYINT(1)` | Indicador de actividad. Se inicia en `true`. |

Una categoría puede tener varios ítems. Cada ítem pertenece a una categoría. La clave foránea impide borrar físicamente categorías referenciadas. Dar de baja un ítem o una categoría cambia `sn_activo` a `false` y conserva el registro en su listado. Los ítems pueden volver a activarse desde el listado. La edición de ítems y categorías pide confirmación al guardar. Una categoría inactiva queda fuera de las nuevas asignaciones. Los ítems vinculados conservan esa categoría y su propio estado.

Las migraciones crean primero `categorias` y luego `items`. Al revertirlas, se elimina primero `items`. Los modelos Eloquent deberán desactivar los timestamps (`public $timestamps = false;`) y declarar `id_categoria` en sus relaciones.

La migración de `cantidad` asigna `0` a los ítems existentes. Un ítem con stock cero sigue visible en el listado.

## Arquitectura y tecnologías

- **Laravel** recibe las solicitudes, valida con Form Requests y usa Eloquent para leer y escribir en MySQL.
- **Inertia** conecta las rutas web de Laravel con las páginas de React en el mismo proyecto. Las páginas reciben los datos y errores de validación a través de Inertia.
- **React** muestra el listado, los formularios y la confirmación de eliminación. Vite compila los recursos del frontend.
- **MySQL** guarda el inventario en la base local `final_ia`. Laravel usa la configuración del archivo `.env` con `DB_CONNECTION=mysql`; el repositorio incluye `.env.example` con valores de referencia.

| Archivo o carpeta | Responsabilidad |
|---|---|
| `routes/web.php` | Rutas del listado, alta, edición y eliminación. |
| `app/Models/Item.php` y `app/Models/Categoria.php` | Modelos Eloquent y relación entre ítems y categorías. |
| `app/Http/Controllers/ItemController.php` | Coordina las operaciones del CRUD y devuelve páginas Inertia o redirecciones al listado. |
| `app/Http/Requests/` | Reglas de alta y edición y mensajes de validación. |
| `database/migrations/` y `database/seeders/` | Creación de las tablas y carga opcional de datos ficticios. |
| `resources/js/` | Páginas de inventario y formulario reutilizable de React. |

| Pantalla o acción | Método y ruta |
|---|---|
| Listado | `GET /items` |
| Formulario de alta | `GET /items/create` |
| Guardar alta | `POST /items` |
| Formulario de edición | `GET /items/{item}/edit` |
| Guardar cambios | `PATCH /items/{item}` |
| Dar de baja un ítem después de confirmar | `DELETE /items/{item}` |
| Reactivar un ítem después de confirmar | `PATCH /items/{item}/activar` |
| Dar de baja una categoría después de confirmar | `DELETE /categorias/{categoria}` |

## Plan de trabajo

| Etapa del final | Tareas | Resultado esperado |
|---|---|---|
| **1. Prompt Engineering** | Convertir el enunciado en requisitos concretos. Precisar el stack, los campos, las validaciones y los resultados esperados. Revisar el prompt de este documento antes de usarlo. | Prompt mejorado para incluir en el reporte. |
| **2. Interacción con el LLM** | Enviar el prompt y guardar el enlace al chat. Revisar que la respuesta incluya los archivos, el esquema y los pasos para ejecutar la aplicación. Pedir correcciones puntuales si aparecen incompatibilidades. | Conversación registrada y código inicial revisado. |
| **3. Implementación en el IDE** | Inicializar el proyecto Laravel con Inertia y React e instalar las dependencias con Composer y npm. Implementar primero alta y listado, luego edición, y por último eliminación con confirmación. Probar cada operación desde el navegador. | Aplicación local con las cuatro operaciones. |
| **4. Vinculación con la base de datos** | Crear la base en MySQL, configurar la conexión y ejecutar las migraciones desde el primer desarrollo del CRUD. Verificar la persistencia tras reiniciar y exportar la estructura y los datos de ejemplo. | Persistencia verificada y base de datos lista para entregar. |

Antes de pasar de la libreta al sistema, contar físicamente los componentes por modelo y ubicación, cotejar las diferencias con el responsable y cargar las cantidades confirmadas en cada ítem. Para la demostración se pueden usar datos ficticios identificados como ejemplos.

## Casos de aceptación

| Prueba | Resultado esperado |
|---|---|
| Crear la categoría Placas con abreviatura `PLC` y registrar Arduino Uno con un precio válido. | El ítem aparece asociado a Placas y ambos registros se crean activos. |
| Intentar registrar otra categoría con la abreviatura `PLC`. | Se rechaza el duplicado. |
| Intentar guardar otra categoría con la misma descripción, o un segundo ítem con la descripción de uno existente. | Se rechaza la descripción duplicada dentro de la tabla correspondiente. |
| Intentar guardar un ítem con descripción vacía, precio negativo o una categoría inexistente. | Se rechaza cada valor inválido sin guardar cambios. |
| Modificar el precio o la categoría de un ítem. | El listado muestra los datos actualizados. |
| Reiniciar la aplicación. | Se conservan los registros y su relación. |
| Cancelar y luego confirmar la baja de un ítem de prueba. | Al cancelar sigue activo. Al confirmar aparece como inactivo y se conserva con `sn_activo = false`. |
| Intentar borrar físicamente una categoría asociada con un ítem. | MySQL impide el borrado. |
| Guardar un ítem con cantidad negativa o decimal. | Se rechaza el valor y la cantidad guardada se conserva. |
| Editar la cantidad de un ítem y guardar `0`. | El listado muestra `0` y el ítem sigue activo. |

## Prompt mejorado para usar con la IA

> Actuá como ingeniero de software y desarrollador senior. Implementá una aplicación web local para el Laboratorio de Innovación Maker, que actualmente registra en papel sus placas Arduino, sensores, motores y cables.
>
> Usá Laravel, Inertia, React y MySQL en un solo proyecto. Definí las migraciones y los modelos Eloquent de `categorias` e `items` según la sección «Datos del inventario». Usá las rutas de la sección «Arquitectura y tecnologías». Implementá el listado de ítems con su estado, el formulario de alta y edición y la baja con confirmación. Mostrá la cantidad disponible en el listado y permití editarla desde el formulario.
>
> Validá en Laravel con Form Requests. Validá la descripción, el precio, la categoría y la cantidad de cada ítem. Aceptá únicamente cantidades enteras no negativas. Validá la unicidad de la descripción dentro de cada tabla y la de la abreviatura de categoría. En edición, excluí el propio registro al verificar duplicados. Respetá la relación entre las tablas. Mostrá los errores junto a los campos sin perder los valores ingresados. Gestioná los registros inexistentes con una respuesta 404. Redirigí al listado al guardar o eliminar y mostrale al usuario el resultado.
>
> Entregá el árbol del proyecto y el contenido completo de los archivos que haya que crear o modificar. Indicá los requisitos y pasos para ejecutar en Windows PowerShell, configurar MySQL mediante `.env`, correr las migraciones, cargar los datos de ejemplo de forma explícita y compilar los recursos de React. Incluí cómo verificar el CRUD y la persistencia tras reiniciar la aplicación, y cómo exportar la estructura y los datos de ejemplo en un archivo SQL. Explicá cualquier supuesto de implementación.

Al enviar el prompt, adjuntar este Markdown para que la IA reciba el modelo de datos y las rutas.

## Entregables y cierre

- [ ] **Reporte de IA.** Incluir el prompt enviado, el enlace real al chat y una reflexión breve sobre una decisión, corrección o problema detectado durante la implementación.
- [ ] **Código fuente.** Entregar los archivos de la aplicación y las instrucciones para ejecutarla desde una carpeta limpia.
- [ ] **Base de datos.** Entregar un archivo SQL de MySQL con estructura y datos de demostración.
- [ ] **Demostración.** Ejecutar los casos de aceptación y poder explicar cómo pasa un dato del formulario de React a MySQL a través de Inertia, Laravel y Eloquent y cómo se garantiza que cada ítem tenga una categoría válida.
