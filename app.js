// ==========================================
// ADMINISTRADOR DE ESTUDIANTES - EDUCONTROL
// ==========================================

// VARIABLES Y ELEMENTOS DEL DOM

const formulario = document.getElementById("formularioEstudiante");
const tabla = document.getElementById("tablaEstudiantes");
const busqueda = document.getElementById("busqueda");

const totalEstudiantes = document.getElementById("totalEstudiantes");
const totalAprobados = document.getElementById("totalAprobados");
const totalReprobados = document.getElementById("totalReprobados");
const promedioGeneral = document.getElementById("promedioGeneral");

const mensajeVacio = document.getElementById("mensajeVacio");
const indiceEdicion = document.getElementById("indiceEdicion");

const tituloFormulario = document.getElementById("tituloFormulario");
const btnGuardar = document.getElementById("btnGuardar");
const btnCancelar = document.getElementById("btnCancelar");

// CONSTANTES

const NOTA_MINIMA = 0;
const NOTA_MAXIMA = 5;
const NOTA_APROBACION = 3;

// ARREGLO DE ESTUDIANTES

let estudiantes = JSON.parse(
    localStorage.getItem("estudiantes")
) || [];

// ==========================================
// 1. GUARDAR INFORMACIÓN EN LOCALSTORAGE
// ==========================================

function guardarDatos() {
    localStorage.setItem(
        "estudiantes",
        JSON.stringify(estudiantes)
    );
}

// ==========================================
// 2. CALCULAR PROMEDIO
// ==========================================

function calcularPromedio(nota1, nota2, nota3) {

    let promedio = (nota1 + nota2 + nota3) / 3;

    return Number(promedio.toFixed(2));
}

// ==========================================
// 3. DETERMINAR APROBACIÓN
// ==========================================

function determinarEstado(promedio) {

    if (promedio >= NOTA_APROBACION) {
        return "Aprobado";
    } else {
        return "Reprobado";
    }
}

// ==========================================
// 4. LIMPIAR FORMULARIO
// ==========================================

function limpiarFormulario() {

    formulario.reset();

    indiceEdicion.value = "";

    tituloFormulario.textContent = "Registrar estudiante";

    btnGuardar.textContent = "➕ Registrar estudiante";

    btnCancelar.hidden = true;
}

// ==========================================
// 5. REGISTRAR ESTUDIANTE
// ==========================================

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const documento = document.getElementById("documento").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const curso = document.getElementById("curso").value.trim();

    const nota1 = Number(document.getElementById("nota1").value);
    const nota2 = Number(document.getElementById("nota2").value);
    const nota3 = Number(document.getElementById("nota3").value);

    // Validar notas

    const notas = [nota1, nota2, nota3];

    for (let nota of notas) {

        if (
            !Number.isFinite(nota) ||
            nota < NOTA_MINIMA ||
            nota > NOTA_MAXIMA
        ) {
            alert("Las calificaciones deben estar entre 0 y 5.");
            return;
        }
    }

    // Verificar documento duplicado

    const posicion = estudiantes.findIndex(
        estudiante => estudiante.documento === documento
    );

    const indice = indiceEdicion.value;

    if (posicion !== -1 && posicion !== Number(indice)) {
        alert("Ya existe un estudiante con ese documento.");
        return;
    }

    // Calcular resultados

    const promedio = calcularPromedio(nota1, nota2, nota3);

    const estado = determinarEstado(promedio);

    // Crear objeto estudiante

    const estudiante = {
        nombre,
        documento,
        correo,
        curso,
        nota1,
        nota2,
        nota3,
        promedio,
        estado
    };

    // Condicional para registrar o modificar

    if (indice === "") {

        estudiantes.push(estudiante);

        alert("Estudiante registrado correctamente.");

    } else {

        estudiantes[Number(indice)] = estudiante;

        alert("Información actualizada correctamente.");
    }

    guardarDatos();

    mostrarEstudiantes();

    limpiarFormulario();

});

// ==========================================
// 6. MOSTRAR ESTUDIANTES EN LA TABLA
// ==========================================

function mostrarEstudiantes(filtro = "") {

    tabla.innerHTML = "";

    let encontrados = 0;

    // Recorrer arreglo

    estudiantes.forEach((estudiante, indice) => {

        const textoBusqueda = filtro.toLowerCase();

        const coincide =
            estudiante.nombre.toLowerCase().includes(textoBusqueda) ||
            estudiante.documento.toLowerCase().includes(textoBusqueda) ||
            estudiante.curso.toLowerCase().includes(textoBusqueda) ||
            estudiante.correo.toLowerCase().includes(textoBusqueda);

        if (!coincide) {
            return;
        }

        encontrados++;

        // Crear fila

        const fila = document.createElement("tr");

        // Función para crear celdas seguras

        function crearCelda(contenido) {

            const celda = document.createElement("td");

            celda.textContent = contenido;

            fila.appendChild(celda);

            return celda;
        }

        crearCelda(estudiante.nombre);
        crearCelda(estudiante.documento);
        crearCelda(estudiante.curso);
        crearCelda(estudiante.promedio.toFixed(2));

        // Estado académico

        const celdaEstado = document.createElement("td");

        const etiqueta = document.createElement("span");

        etiqueta.className = "estado " +
            (estudiante.estado === "Aprobado"
                ? "aprobado"
                : "reprobado");

        etiqueta.textContent = estudiante.estado;

        celdaEstado.appendChild(etiqueta);

        fila.appendChild(celdaEstado);

        // Acciones

        const celdaAcciones = document.createElement("td");

        const contenedor = document.createElement("div");

        contenedor.className = "acciones";

        // Botón editar

        const btnEditar = document.createElement("button");

        btnEditar.textContent = "✏️";

        btnEditar.className = "btn-edit";

        btnEditar.title = "Editar estudiante";

        btnEditar.addEventListener("click", () => {
            editarEstudiante(indice);
        });

        // Botón eliminar

        const btnEliminar = document.createElement("button");

        btnEliminar.textContent = "🗑️";

        btnEliminar.className = "btn-delete";

        btnEliminar.title = "Eliminar estudiante";

        btnEliminar.addEventListener("click", () => {
            eliminarEstudiante(indice);
        });

        contenedor.appendChild(btnEditar);
        contenedor.appendChild(btnEliminar);

        celdaAcciones.appendChild(contenedor);

        fila.appendChild(celdaAcciones);

        tabla.appendChild(fila);

    });

    // Mostrar mensaje cuando no hay resultados

    mensajeVacio.hidden = encontrados > 0;

    if (encontrados === 0 && estudiantes.length > 0 && filtro !== "") {

        mensajeVacio.querySelector("h3").textContent =
            "No se encontraron estudiantes";

        mensajeVacio.querySelector("p").textContent =
            "Intenta buscar con otro dato.";

    } else {

        mensajeVacio.querySelector("h3").textContent =
            "No hay estudiantes registrados";

        mensajeVacio.querySelector("p").textContent =
            "Agrega un estudiante utilizando el formulario.";
    }

    actualizarEstadisticas();
}

// ==========================================
// 7. EDITAR ESTUDIANTE
// ==========================================

function editarEstudiante(indice) {

    const estudiante = estudiantes[indice];

    document.getElementById("nombre").value = estudiante.nombre;

    document.getElementById("documento").value = estudiante.documento;

    document.getElementById("correo").value = estudiante.correo;

    document.getElementById("curso").value = estudiante.curso;

    document.getElementById("nota1").value = estudiante.nota1;

    document.getElementById("nota2").value = estudiante.nota2;

    document.getElementById("nota3").value = estudiante.nota3;

    indiceEdicion.value = indice;

    tituloFormulario.textContent = "Modificar estudiante";

    btnGuardar.textContent = "💾 Guardar cambios";

    btnCancelar.hidden = false;

    // Desplazar hacia el formulario

    formulario.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

// ==========================================
// 8. ELIMINAR ESTUDIANTE
// ==========================================

function eliminarEstudiante(indice) {

    const estudiante = estudiantes[indice];

    const confirmar = confirm(
        "¿Deseas eliminar al estudiante " +
        estudiante.nombre + "?"
    );

    if (confirmar) {

        estudiantes.splice(indice, 1);

        guardarDatos();

        mostrarEstudiantes(busqueda.value);

        limpiarFormulario();

        alert("Estudiante eliminado correctamente.");
    }
}

// ==========================================
// 9. ACTUALIZAR ESTADÍSTICAS
// ==========================================

function actualizarEstadisticas() {

    let aprobados = 0;

    let reprobados = 0;

    let sumaPromedios = 0;

    // Recorrer estudiantes

    for (let estudiante of estudiantes) {

        sumaPromedios += estudiante.promedio;

        if (estudiante.estado === "Aprobado") {

            aprobados++;

        } else {

            reprobados++;
        }
    }

    let promedio = estudiantes.length > 0
        ? sumaPromedios / estudiantes.length
        : 0;

    totalEstudiantes.textContent = estudiantes.length;

    totalAprobados.textContent = aprobados;

    totalReprobados.textContent = reprobados;

    promedioGeneral.textContent = promedio.toFixed(2);
}

// ==========================================
// 10. BUSCAR ESTUDIANTES
// ==========================================

busqueda.addEventListener("input", function() {

    mostrarEstudiantes(this.value);

});

// ==========================================
// 11. CANCELAR EDICIÓN
// ==========================================

btnCancelar.addEventListener("click", function() {

    limpiarFormulario();

});

// ==========================================
// 12. MOSTRAR FECHA ACTUAL
// ==========================================

function mostrarFecha() {

    const fecha = new Date();

    document.getElementById("fecha").textContent =
        fecha.toLocaleDateString("es-CO", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        });
}

// ==========================================
// 13. INICIALIZAR APLICACIÓN
// ==========================================

function iniciarAplicacion() {

    mostrarFecha();

    mostrarEstudiantes();

    console.log("EduControl iniciado correctamente.");

    console.log("Estudiantes almacenados:", estudiantes);
}

// Ejecutar aplicación

iniciarAplicacion();