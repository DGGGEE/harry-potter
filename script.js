// TELAS
function mostrarCadastro(){
    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("cadastroPage").classList.remove("hidden");
}

function mostrarLogin(){
    document.getElementById("cadastroPage").classList.add("hidden");
    document.getElementById("loginPage").classList.remove("hidden");
}

function mostrarHome(){
    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("cadastroPage").classList.add("hidden");
    document.getElementById("homePage").classList.remove("hidden");
}

// CADASTRO
function cadastrar(){

    let nome = document.getElementById("cadNome").value;
    let senha = document.getElementById("cadSenha").value;
    let confirmar = document.getElementById("cadConfirmar").value;

    if(nome === "" || senha === "" || confirmar === ""){
        alert("Preencha todos os campos!");
        return;
    }

    if(senha !== confirmar){
        alert("Senhas não coincidem!");
        return;
    }

    localStorage.setItem("user", JSON.stringify({
        nome:nome,
        senha:senha
    }));

    alert("Conta criada com sucesso!");
    mostrarLogin();
}

// LOGIN
function login(){

    let nome = document.getElementById("loginNome").value;
    let senha = document.getElementById("loginSenha").value;

    let user = JSON.parse(localStorage.getItem("user"));

    if(!user){
        alert("Crie uma conta primeiro!");
        return;
    }

    if(nome === user.nome && senha === user.senha){

        document.getElementById("usuario").innerText = nome;
        mostrarHome();

    }else{
        alert("Nome ou senha incorretos!");
    }
}

// LOGOUT
function logout(){
    mostrarLogin();
}

// ============================
// CASAS DE HOGWARTS
// ============================

function casa(nome){

    let texto = "";

    if(nome === "Grifinória"){
        texto = "🦁 Grifinória valoriza coragem, bravura e determinação. Sua casa é de bruxos como Harry Potter e Hermione Granger.";
    }

    if(nome === "Sonserina"){
        texto = "🐍 Sonserina valoriza ambição, inteligência e poder. Muitos grandes bruxos das trevas vieram daqui.";
    }

    if(nome === "Corvinal"){
        texto = "🦅 Corvinal valoriza sabedoria, criatividade e inteligência. É a casa dos estudiosos de Hogwarts.";
    }

    if(nome === "Lufa-Lufa"){
        texto = "🦡 Lufa-Lufa valoriza lealdade, trabalho duro e justiça. É a casa mais justa e acolhedora.";

    }

    document.getElementById("resultado").innerText = texto;
}

// ============================
// QUIZ DE HOGWARTS
// ============================

let quizIndex = 0;
let pontos = 0;

let quiz = [
    {
        pergunta:"Qual é a casa de Harry Potter?",
        alternativas:["Sonserina","Grifinória","Corvinal","Lufa-Lufa"],
        correta:1
    },
    {
        pergunta:"Qual objeto seleciona os alunos?",
        alternativas:["Varinha","Chapéu Seletor","Livro","Mapa"],
        correta:1
    },
    {
        pergunta:"Qual professor é diretor de Hogwarts no início?",
        alternativas:["Snape","Dumbledore","McGonagall","Hagrid"],
        correta:1
    }
];

function abrirQuiz(){
    document.getElementById("quizBox").classList.remove("hidden");
    quizIndex = 0;
    pontos = 0;
    mostrarPergunta();
}

function mostrarPergunta(){

    let q = quiz[quizIndex];

    document.getElementById("pergunta").innerText = q.pergunta;

    document.getElementById("alt0").innerText = q.alternativas[0];
    document.getElementById("alt1").innerText = q.alternativas[1];
    document.getElementById("alt2").innerText = q.alternativas[2];
    document.getElementById("alt3").innerText = q.alternativas[3];
}

function responder(opcao){

    if(opcao === quiz[quizIndex].correta){
        pontos++;
    }

    quizIndex++;

    if(quizIndex < quiz.length){
        mostrarPergunta();
    }else{
        document.getElementById("resultadoQuiz").innerText =
        "🏆 Você acertou " + pontos + " de " + quiz.length + " perguntas!";
    }
}