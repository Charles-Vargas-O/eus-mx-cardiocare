const token =
localStorage.getItem(
    "token"
);

document.getElementById(
    "doctorNombre"
).innerText =

localStorage.getItem(
    "nombre"
);

/* =========================
   CARGAR DASHBOARD
========================= */

async function cargarDashboard(){

    try{

        const response =
        await fetch(

            "http://127.0.0.1:5000/dashboard",

            {

                headers:{

                    "Authorization":
                    `Bearer ${token}`

                }
            }
        );

        const data =
        await response.json();

        document.getElementById(
            "pacientes"
        ).innerText =
        data.pacientes;

        document.getElementById(
            "medicos"
        ).innerText =
        data.medicos;

        document.getElementById(
            "consultas"
        ).innerText =
        data.consultas_hoy;

        document.getElementById(
            "riesgo"
        ).innerText =
        data.riesgo_alto;
        if(
    data.riesgo_alto > 0
){

    document.getElementById(
        "alertaRiesgo"
    ).style.display =
    "block";
}

        crearGrafica(data.grafica);

        cargarPacientesPrioritarios(
    data.prioritarios
);

    }catch(error){

        console.log(
            "Error dashboard:",
            error
        );
    }
}

/* =========================
   GRAFICA
========================= */
function crearGrafica(grafica){

    const ctx =
    document.getElementById(
        "monitorChart"
    );

    new Chart(ctx, {

        type: "line",

        data: {

            labels:
            grafica.labels,

            datasets: [

                {

                    label:
                    "Actividad clínica semanal",

                    data:
                    grafica.data,

                    borderColor:
                    "#7b1e3a",

                    backgroundColor:
                    "rgba(123,30,58,0.15)",

                    fill:true,

                    tension:0.45,

                    pointBackgroundColor:
                    "#7b1e3a",

                    pointBorderColor:
                    "#ffffff",

                    pointRadius:6,

                    pointHoverRadius:8
                }
            ]
        },

        options: {

            responsive:true,

            maintainAspectRatio:false,

            plugins: {

                legend: {

                    display:true
                }
            },

            scales: {

                y: {

                    beginAtZero:true
                }
            }
        }
    });
}
/* =========================
   PACIENTES PRIORITARIOS
========================= */

function cargarPacientesPrioritarios(
    pacientes
){

    let html = "";

    pacientes.forEach(p => {

        let riesgo = "MEDIO";
        let clase = "medium";
        let detalle =
        "Seguimiento cardiovascular";

        if(
            p.tipo_sangre === "O-"
        ){

            riesgo = "ALTO";
            clase = "";
            detalle =
            "Paciente prioritario";

        }

        html += `

        <div class="risk-item">

            <div>

                <strong>
                ${p.nombre}
                </strong>

                <p>
                ${detalle}
                </p>

            </div>

            <span class="risk-badge ${clase}">
            ${riesgo}
            </span>

        </div>
        `;
    });

    if(
        pacientes.length === 0
    ){

        html = `

        <div class="risk-item">

            <div>

                <strong>
                Sin pacientes prioritarios
                </strong>

                <p>
                Todo estable actualmente
                </p>

            </div>

        </div>
        `;
    }

    document.getElementById(
        "listaRiesgo"
    ).innerHTML = html;
}

/* =========================
   INICIAR
========================= */

cargarDashboard();