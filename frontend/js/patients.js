const token =
localStorage.getItem("token");

async function cargarPacientes(){

    const response = await fetch(
        "http://127.0.0.1:5000/patients",
        {
            headers:{
                "Authorization":
                `Bearer ${token}`
            }
        }
    );

    const data =
    await response.json();

    let html = "";

    data.forEach(p => {

        html += `

        <tr>

            <td>${p.id}</td>

            <td>
                ${p.nombre}
                ${p.apellido}
            </td>

            <td>${p.edad}</td>

            <td>${p.presion_arterial}</td>

            <td>${p.colesterol}</td>

            <td>${p.frecuencia_cardiaca}</td>

            <td>${p.fumador}</td>

        </tr>
        `;
    });

    document.getElementById(
        "tablaPacientes"
    ).innerHTML = html;
}

function buscarPaciente(){

    let input =
    document.getElementById(
        "busqueda"
    ).value.toLowerCase();

    let filas =
    document.querySelectorAll("tbody tr");

    filas.forEach(fila => {

        let texto =
        fila.innerText.toLowerCase();

        fila.style.display =
        texto.includes(input)
        ? ""
        : "none";
    });
}

cargarPacientes();