
// QUIZ
const quiz = [
    {
        pergunta: "Qual prática protege melhor o solo?",
        opcoes: ["Queimada", "Rotação de culturas", "Desmatamento"],
        correta: 1
    },
    {
        pergunta: "Qual energia é mais sustentável?",
        opcoes: ["Carvão", "Energia solar", "Diesel"],
        correta: 1
    },
    {
        pergunta: "O que ajuda a economizar água?",
        opcoes: ["Irrigação por gotejamento", "Mangueira aberta", "Desperdício"],
        correta: 0
    }
];

let atual = 0;

// CARREGAR QUIZ
function carregarPergunta() {
    let q = quiz[atual];

    document.getElementById("pergunta").innerText = q.pergunta;

    let op = document.getElementById("opcoes");
    op.innerHTML = "";

    q.opcoes.forEach((texto, i) => {
        let btn = document.createElement("button");
        btn.innerText = texto;
        btn.onclick = () => verificar(i);
        op.appendChild(btn);
    });
}

// VERIFICAR RESPOSTA
function verificar(resposta) {
    let q = quiz[atual];

    if (resposta === q.correta) {
        document.getElementById("resultado").innerText = "✔ Correto!";
    } else {
        document.getElementById("resultado").innerText = "❌ Errado!";
    }

    atual++;

    if (atual < quiz.length) {
        setTimeout(carregarPergunta, 1200);
    } else {
        document.getElementById("resultado").innerText += " | Quiz finalizado!";
    }
}

// PAINEL DE INFORMAÇÕES COM IMAGEM + TEXTO
function mostrarInfo(tipo) {
    let box = document.getElementById("infoBox");

    if (tipo === "agua") {
        box.innerHTML = `
        <h3>💧 Água no Agro</h3>
        <img src="https://blog.syngentadigital.ag/wp-content/uploads/2019/07/regador-de-agua.jpeg">
        <p>A água é essencial para a produção agrícola. O uso consciente garante sustentabilidade e preservação dos recursos naturais.</p>
        `;
    }

    if (tipo === "solo") {
        box.innerHTML = `
        <h3>🌱 Solo Saudável</h3>
        <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef">
        <p>O solo fértil depende de boas práticas como rotação de culturas e uso de fertilizantes naturais.</p>
        `;
    }

    if (tipo === "energia") {
        box.innerHTML = `
        <h3>☀️ Energia Limpa</h3>
        <img src="https://images.unsplash.com/photo-1509391366360-2e959784a276">
        <p>A energia solar reduz impactos ambientais e ajuda na sustentabilidade do campo.</p>
        `;
    }

    if (tipo === "tecnologia") {
        box.innerHTML = `
        <h3>🤖 Tecnologia no Campo</h3>
        <img src="https://networdagro.com.br/blog/wp-content/uploads/2021/01/agro-5-0-990x550.jpg">
        <p>Drones, sensores e inteligência artificial ajudam a aumentar a produção e reduzir impactos ambientais.</p>
        `;
    }
}

// CONTATO
function enviarContato() {
    document.getElementById("msgContato").innerText =
        "✔ Mensagem enviada com sucesso! Entraremos em contato em breve.";
}

// MODO ESCURO
function alternarModo() {
    document.body.classList.toggle("dark");
}

// INICIAR
carregarPergunta();