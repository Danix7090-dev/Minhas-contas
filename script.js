function mostrar_tela(id){
    const telas = document.querySelectorAll(".tela");

    telas.forEach(tela => {
        tela.style.display = "none";
    });

    document.getElementById(id).style.display = "block";
}

const resultado = document.getElementById("resultado");
const btn_01 = document.getElementById("btn_01");

const Apelido = "Daniel";
const Senha = 7090;

btn_01.onclick = function(){
    const username = document.getElementById("username").value;
    const password = Number(document.getElementById("password").value);

    if(username === Apelido && password === Senha){
        mostrar_tela("tela_02");
    }
    else{
        resultado.InnerText = "Username or Password invalid";
    };
}