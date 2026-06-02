const token =
localStorage.getItem("token");

const params =
new URLSearchParams(
    window.location.search
);

const id =
params.get("id");

async function cargarExpediente(){

    try{

        const response =
        await fetch(

            `http://127.0.0.1:5000/paciente/${id}`,

            {

                headers:{
                    "Authorization":
                    `Bearer ${token}`
                }
            }
        );

        const data =
        await response.json();

        console.log("DATA:");
        console.log(data);

        // DATOS PACIENTE
        document.getElementById(
            "nombrePaciente"
        ).innerText =
        data.paciente.nombre;

        document.getElementById(
            "sexoPaciente"
        ).innerText =
        data.paciente.sexo;

        document.getElementById(
            "sangrePaciente"
        ).innerText =
        data.paciente.sangre;

        document.getElementById(
            "telefonoPaciente"
        ).innerText =
        data.paciente.telefono;
        document.getElementById(
    "alergiasPaciente"
).innerHTML =

data.alergias.length > 0

?

data.alergias.join("<br>")

:

"Sin alergias registradas";

let antecedentesHTML = "";

data.antecedentes.forEach(a => {

    antecedentesHTML += `

    • ${a.enfermedad}
    (${a.parentesco})<br>

    `;
});

document.getElementById(
    "antecedentesPaciente"
).innerHTML =

antecedentesHTML ||

"Sin antecedentes";

        // CONSULTAS
        let html = "";

        data.consultas.forEach(c => {

            html += `

<div class="consulta-card">

    <div class="consulta-date">
    ${c.fecha}
    </div>

    <p>
    <span class="consulta-label">
    Motivo:
    </span>
    ${c.motivo}
    </p>

    <p>
    <span class="consulta-label">
    Diagnóstico:
    </span>
    ${c.diagnostico}
    </p>

    <p>
    <span class="consulta-label">
    Plan Clínico:
    </span>
    ${c.plan}
    </p>

    <div class="mt-3">

        <button
        class="btn btn-warning btn-sm"

        onclick="editarConsulta(
            ${c.id_consulta},
            '${c.motivo}',
            '${c.diagnostico}',
            '${c.plan}'
        )"
        >

        Editar

        </button>

        <button
        class="btn btn-danger btn-sm"

        onclick="eliminarConsulta(
            ${c.id_consulta}
        )"
        >

        Eliminar

        </button>

    </div>

</div>
`;
        });

        document.getElementById(
            "consultas"
        ).innerHTML = html;

    }catch(error){

        console.log(error);

        alert(
            "Error cargando expediente"
        );
    }
}

cargarExpediente();
async function guardarConsulta(){

    const motivo =
    document.getElementById(
        "motivoConsulta"
    ).value;

    const diagnostico =
    document.getElementById(
        "diagnosticoConsulta"
    ).value;

    const plan =
    document.getElementById(
        "planConsulta"
    ).value;

    const response =
    await fetch(

        "http://127.0.0.1:5000/nueva-consulta",

        {

            method:"POST",

            headers:{

                "Content-Type":
                "application/json",

                "Authorization":
                `Bearer ${token}`
            },

            body:JSON.stringify({

                id_paciente:id,
                motivo,
                diagnostico,
                plan
            })
        }
    );

    const data =
await response.json();

mostrarToast(
    "Consulta registrada correctamente"
);

setTimeout(()=>{

    location.reload();

},1200);
}
function mostrarToast(mensaje){

    const toast =
    document.createElement("div");

    toast.className =
    "toast-eus";

    toast.innerText =
    mensaje;

    document.body.appendChild(toast);

    setTimeout(() => {

        toast.classList.add("mostrar");

    },100);

    setTimeout(() => {

        toast.classList.remove("mostrar");

        setTimeout(()=>{

            toast.remove();

        },500);

    },3000);
}
async function eliminarConsulta(idConsulta){

    if(!confirm(
        "¿Eliminar esta consulta?"
    )){
        return;
    }

    const response =
    await fetch(

        `http://127.0.0.1:5000/eliminar-consulta/${idConsulta}`,

        {

            method:"DELETE",

            headers:{
                "Authorization":
                `Bearer ${token}`
            }
        }
    );

    const data =
    await response.json();

    mostrarToast(data.mensaje);

    cargarExpediente();
}

function editarConsulta(
    id,
    motivo,
    diagnostico,
    plan
){

    const nuevoMotivo =
    prompt(
        "Editar motivo",
        motivo
    );

    const nuevoDiagnostico =
    prompt(
        "Editar diagnóstico",
        diagnostico
    );

    const nuevoPlan =
    prompt(
        "Editar plan clínico",
        plan
    );

    actualizarConsulta(
        id,
        nuevoMotivo,
        nuevoDiagnostico,
        nuevoPlan
    );
}

async function actualizarConsulta(
    id,
    motivo,
    diagnostico,
    plan
){

    const response =
    await fetch(

        `http://127.0.0.1:5000/editar-consulta/${id}`,

        {

            method:"PUT",

            headers:{

                "Content-Type":
                "application/json",

                "Authorization":
                `Bearer ${token}`
            },

            body:JSON.stringify({

                motivo,
                diagnostico,
                plan
            })
        }
    );

    const data =
    await response.json();

    mostrarToast(data.mensaje);

    cargarExpediente();
}