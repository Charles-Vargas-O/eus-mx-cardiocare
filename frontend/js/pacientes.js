const token =
localStorage.getItem("token");

let pacientesGlobal = [];
let mostrandoTodos = false;
let categoriaActual = "todos";
async function cargarPacientes(){

    const response =
    await fetch(

        "http://127.0.0.1:5000/pacientes",

        {

            headers:{ 

                "Authorization":
                `Bearer ${token}`

            }
        }
    );

    const data =
    await response.json();
    console.log(data);

    pacientesGlobal = data;

    renderPacientes(data);
    document.getElementById(
    "totalPacientes"
).innerText = data.length;

document.getElementById(
    "nuevosPacientes"
).innerText = data.length;

document.getElementById(
    "consultasHoy"
).innerText = 0;

document.getElementById(
    "pacientesRiesgo"
).innerText = 0;

    actualizarStats();
}

function renderPacientes(lista) {

    let prioridad = "";
    let seguimiento = "";
    let estable = "";

    let pacientesMostrar = lista;

    if(!mostrandoTodos){

        pacientesMostrar =
        lista.slice(0,10);
    }

    pacientesMostrar.forEach(p => {

        let riesgo = "Estable";
        let clase = "risk-low";
        let icono = "🟢";

        // SIMULACIÓN TEMPORAL
        // después será IA o reglas reales

        if(
            p.tipo_sangre === "O-"
        ){

            riesgo = "Prioritario";
            clase = "risk-high";
            icono = "🔴";

        }else if(
            p.sexo === "M"
        ){

            riesgo = "Seguimiento";
            clase = "risk-medium";
            icono = "🟠";
        }

        const card = `

        <div class="patient-card-mini">

            <div class="patient-top">

                <div>

                    <h5>
                    ${p.nombre}
                    </h5>

                    <span class="patient-curp">
                    ${p.curp}
                    </span>

                </div>

                <span class="risk-pill ${clase}">
                    ${icono} ${riesgo}
                </span>

            </div>

            <div class="patient-mini-info">

                <span>
                🩸 ${p.tipo_sangre}
                </span>

                <span>
                📞 ${p.telefono}
                </span>

            </div>

            <div class="mt-3 d-flex gap-2">

                <button
                class="btn btn-eus btn-sm"

                onclick="verExpediente(${p.id})"
                >

                Expediente

                </button>

                <button
                class="btn btn-outline-dark btn-sm"

                onclick="toggleInfo(${p.id})"
                >

                Detalles

                </button>

            </div>

            <div
            id="info-${p.id}"
            class="patient-info"
            style="display:none;"
            >

                <hr>

                <p>
                Sexo:
                ${p.sexo}
                </p>

            </div>

        </div>
        `;

        if(riesgo === "Prioritario"){

            prioridad += card;

        }else if(riesgo === "Seguimiento"){

            seguimiento += card;

        }else{

            estable += card;
        }
    });

    document.getElementById(
        "contenedorPacientes"
    ).innerHTML = `

    <div class="risk-section">

        <h3 class="section-risk-title high">
        🔴 Pacientes Prioritarios
        </h3>

        <div class="patient-grid">
        ${prioridad || "<p>Sin pacientes prioritarios</p>"}
        </div>

    </div>

    <div class="risk-section">

        <h3 class="section-risk-title medium">
        🟠 Seguimiento
        </h3>

        <div class="patient-grid">
        ${seguimiento || "<p>Sin pacientes en seguimiento</p>"}
        </div>

    </div>

    <div class="risk-section">

        <h3 class="section-risk-title low">
        🟢 Estables
        </h3>

        <div class="patient-grid">
        ${estable || "<p>Sin pacientes estables</p>"}
        </div>

    </div>
    `;
}

function toggleInfo(id){

    const div =
    document.getElementById(
        `info-${id}`
    );

    if(div.style.display === "none"){

        div.style.display = "block";

    }else{

        div.style.display = "none";
    }
}

function filtrarPacientes(){

    const texto =
    document.getElementById(
        "buscarCurp"
    ).value.toLowerCase();

    const filtrados =
    pacientesGlobal.filter(p =>

        p.curp.toLowerCase()
        .includes(texto)
    );

    renderPacientes(filtrados);
}

function verExpediente(id){

    window.location.href =
    `expediente.html?id=${id}`;
}
document.getElementById(
    "nombreDoctor"
).innerText =

localStorage.getItem(
    "nombre"
);
cargarPacientes();
let nuevoPacienteID = null;

async function crearPaciente(){

    const body = {

        nombre:
        document.getElementById(
            "nombre"
        ).value,

        apellido_p:
        document.getElementById(
            "apellidoP"
        ).value,

        apellido_m:
        document.getElementById(
            "apellidoM"
        ).value,

        curp:
        document.getElementById(
            "curpNuevo"
        ).value,

        sexo:
        document.getElementById(
            "sexo"
        ).value,

        sangre:
        document.getElementById(
            "sangre"
        ).value,

        telefono:
        document.getElementById(
            "telefono"
        ).value
    };

    const boton =
    event.target;

    boton.innerText =
    "Registrando...";

    boton.disabled = true;

    const response =
    await fetch(

        "http://127.0.0.1:5000/crear-paciente",

        {

            method:"POST",

            headers:{

                "Content-Type":
                "application/json",

                "Authorization":
                `Bearer ${token}`
            },

            body:JSON.stringify(body)
        }
    );

    const data =
    await response.json();

    nuevoPacienteID =
    data.id_paciente;

    const modal =
    bootstrap.Modal.getInstance(

        document.getElementById(
            "modalPaciente"
        )
    );

    modal.hide();

    const success =
    new bootstrap.Modal(

        document.getElementById(
            "modalSuccess"
        )
    );

    success.show();

    cargarPacientes();
}
function abrirExpedienteNuevo(){

    window.location.href =

    `expediente.html?id=${nuevoPacienteID}`;
}
function mostrarTodos(){

    mostrandoTodos = !mostrandoTodos;

    renderPacientes(
        pacientesGlobal
    );

    const boton =
    document.getElementById(
        "btnMostrarTodos"
    );

    if(mostrandoTodos){

        boton.innerText =
        "▲ Mostrar menos";

    }else{

        boton.innerText =
        "▼ Ver listado completo";
    }
    function actualizarStats(){

    document.getElementById(
        "totalPacientes"
    ).innerText =

    pacientesGlobal.length;

    document.getElementById(
        "consultasHoy"
    ).innerText =

    pacientesGlobal.length > 0

    ?

    Math.floor(
        pacientesGlobal.length / 2
    )

    :

    0;

    document.getElementById(
        "nuevosMes"
    ).innerText =

    Math.floor(
        pacientesGlobal.length / 4
    );

    const riesgo = pacientesGlobal.filter(p =>

        p.tipo_sangre === "O-"
    );

    document.getElementById(
        "riesgoPacientes"
    ).innerText =

    riesgo.length;
}
function mostrarTodosPacientes(){

    renderPacientes(
        pacientesGlobal
    );
}

function mostrarRecientes(){

    // últimos pacientes registrados
    // simulación temporal

    const recientes =
    [...pacientesGlobal]
    .reverse()
    .slice(0,5);

    renderPacientes(
        recientes
    );
}

function mostrarRiesgo(){

    // simulación de riesgo

    const riesgo =
    pacientesGlobal.filter(p =>

        p.tipo_sangre === "O-"
        ||
        p.sexo === "M"
    );

    renderPacientes(
        riesgo
    );
}

function mostrarCategoria(tipo){

    categoriaActual = tipo;

    let lista = [...pacientesGlobal];

    if(tipo === "recientes"){

        lista = lista.slice(-5);
    }

    if(tipo === "riesgo"){

        lista = lista.filter(p =>

            p.tipo_sangre === "O-"
        );
    }

    renderPacientes(lista);

    document
    .querySelectorAll(".filter-btn")
    .forEach(btn => {

        btn.classList.remove(
            "active-filter"
        );

    });

    event.target.classList.add(
        "active-filter"
    );
}
}
function activarFiltro(boton){

    document
    .querySelectorAll(".filter-btn")
    .forEach(btn => {

        btn.classList.remove(
            "active-filter"
        );
    });

    boton.classList.add(
        "active-filter"
    );
}