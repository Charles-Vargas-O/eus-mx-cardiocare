async function login(){

    const cedula =
        document.getElementById(
            "cedula"
        ).value;

    const password =
        document.getElementById(
            "password"
        ).value;

    const response = await fetch(

        "http://127.0.0.1:5000/login",

        {

            method:"POST",

            headers:{
                "Content-Type":
                "application/json"
            },

            body:JSON.stringify({

                cedula:cedula,

                password:password

            })
        }
    );

    const data =
        await response.json();

    if(response.ok){

        localStorage.setItem(
            "token",
            data.token
        );

        localStorage.setItem(
            "nombre",
            data.nombre
        );

        localStorage.setItem(
            "rol",
            data.rol
        );

        window.location.href =
            "dashboard.html";

    }else{

        document.getElementById(
            "mensaje"
        ).innerText =
            data.mensaje;
    }
}