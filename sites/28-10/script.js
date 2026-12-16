
/* ===== BANCO DE CURIOSIDADES ===== */

const curiosidades = [
    {
        titulo: "O polvo tem três corações",
        categoria: "ciencia",
        nomeCategoria: "Ciência",
        emoji: "🐙",
        cor: "#ffe0e9",
        resumo: "Dois corações ajudam a levar sangue às brânquias, enquanto o terceiro o bombeia para o resto do corpo.",
        detalhe: "O sangue dos polvos é azulado porque utiliza hemocianina, uma proteína que contém cobre para transportar oxigênio. Curiosamente, o coração sistêmico deixa de bater temporariamente durante a natação."
    },
    {
        titulo: "As árvores se comunicam?",
        categoria: "natureza",
        nomeCategoria: "Natureza",
        emoji: "🌳",
        cor: "#d7f5df",
        resumo: "Raízes, fungos e sinais químicos podem ajudar plantas a interagir com o ambiente.",
        detalhe: "Algumas árvores se conectam a fungos do solo por meio de associações chamadas micorrizas. Essas relações podem participar da troca de nutrientes e da sinalização química. Isso não significa que as árvores conversem como os seres humanos."
    },
    {
        titulo: "O espaço tem cheiro?",
        categoria: "espaco",
        nomeCategoria: "Espaço",
        emoji: "🪐",
        cor: "#e8ddff",
        resumo: "Astronautas já descreveram odores incomuns nos trajes após caminhadas espaciais.",
        detalhe: "Relatos de astronautas comparam o cheiro residual dos trajes a metal, fumaça ou algo queimado. Como o espaço é praticamente um vácuo, não se trata de sentir um cheiro diretamente no espaço, mas de resíduos percebidos após o retorno à nave."
    },
    {
        titulo: "A internet viaja por cabos",
        categoria: "tecnologia",
        nomeCategoria: "Tecnologia",
        emoji: "🌐",
        cor: "#d8f0ff",
        resumo: "Grande parte da comunicação internacional passa por cabos submarinos de fibra óptica.",
        detalhe: "Esses cabos transportam dados por meio de pulsos de luz. Eles conectam continentes e permitem a transmissão rápida de mensagens, vídeos e informações entre países."
    },
    {
        titulo: "Seu cérebro é um explorador",
        categoria: "ciencia",
        nomeCategoria: "Ciência",
        emoji: "🧠",
        cor: "#ffe3c9",
        resumo: "O cérebro interpreta sinais dos sentidos para ajudar você a compreender o mundo.",
        detalhe: "Visão, audição, tato, olfato e paladar enviam informações que o sistema nervoso processa. O cérebro também combina essas informações com experiências anteriores para interpretar o que está acontecendo."
    },
    {
        titulo: "Abelhas dançarinas",
        categoria: "natureza",
        nomeCategoria: "Natureza",
        emoji: "🐝",
        cor: "#fff1b9",
        resumo: "Algumas abelhas usam movimentos para indicar onde há alimento.",
        detalhe: "A chamada dança do requebrado, observada em abelhas melíferas, pode transmitir informações sobre a direção e a distância aproximada de uma fonte de alimento em relação à colmeia."
    },
    {
        titulo: "Um dia em Vênus",
        categoria: "espaco",
        nomeCategoria: "Espaço",
        emoji: "🟠",
        cor: "#ffdfc7",
        resumo: "Vênus leva mais tempo para girar sobre si mesmo do que para completar uma órbita ao redor do Sol.",
        detalhe: "Uma rotação de Vênus dura aproximadamente 243 dias terrestres, enquanto sua volta ao redor do Sol leva cerca de 225 dias terrestres. Por isso, seu dia sideral é mais longo que seu ano."
    },
    {
        titulo: "Robôs que aprendem",
        categoria: "tecnologia",
        nomeCategoria: "Tecnologia",
        emoji: "🤖",
        cor: "#d9e6ff",
        resumo: "Alguns sistemas de inteligência artificial identificam padrões a partir de exemplos.",
        detalhe: "No aprendizado de máquina, modelos são treinados com dados para reconhecer padrões e produzir previsões ou respostas. A qualidade dos dados e a forma de treinamento influenciam os resultados."
    },
    {
        titulo: "A água é uma viajante",
        categoria: "natureza",
        nomeCategoria: "Natureza",
        emoji: "💧",
        cor: "#c9efff",
        resumo: "A água circula continuamente entre oceanos, atmosfera, solo e seres vivos.",
        detalhe: "No ciclo da água, a evaporação e a transpiração levam água para a atmosfera. Depois, a condensação forma nuvens e a precipitação devolve água à superfície. Parte dela infiltra no solo ou escoa até rios e oceanos."
    },
    {
        titulo: "O Sol é uma estrela",
        categoria: "espaco",
        nomeCategoria: "Espaço",
        emoji: "☀️",
        cor: "#fff0a8",
        resumo: "O Sol é a estrela mais próxima da Terra e fornece a maior parte da energia que sustenta a vida por aqui.",
        detalhe: "O Sol produz energia por fusão nuclear em seu núcleo, onde núcleos de hidrogênio se combinam para formar hélio. A energia liberada chega à Terra principalmente na forma de radiação."
    },
    {
        titulo: "O efeito da gravidade",
        categoria: "ciencia",
        nomeCategoria: "Ciência",
        emoji: "🍎",
        cor: "#ffd9d5",
        resumo: "A gravidade mantém planetas em órbita e faz objetos caírem em direção ao solo.",
        detalhe: "Todos os objetos com massa exercem atração gravitacional. A gravidade da Terra mantém a Lua em órbita e nos mantém próximos à superfície do planeta."
    },
    {
        titulo: "A tecnologia do GPS",
        categoria: "tecnologia",
        nomeCategoria: "Tecnologia",
        emoji: "📡",
        cor: "#d8f5e7",
        resumo: "O GPS utiliza sinais de satélites para estimar sua localização.",
        detalhe: "Um receptor compara os tempos de chegada de sinais de vários satélites para calcular sua posição. Relógios muito precisos e correções relativísticas são importantes para manter a exatidão do sistema."
    }
];

/* ===== ELEMENTOS DA PÁGINA ===== */

const grade = document.querySelector("#grade-cartoes");
const campoPesquisa = document.querySelector("#campo-pesquisa");
const botaoLimpar = document.querySelector("#limpar-pesquisa");
const botaoAleatorio = document.querySelector("#botao-aleatorio");
const mensagemVazia = document.querySelector("#mensagem-vazia");
const botoesCategoria = document.querySelectorAll(".categoria");

let categoriaAtual = "todos";

/* ===== CRIAR CARTÕES ===== */

function criarCartao(item, indice) {
    const cartao = document.createElement("article");
    cartao.className = "cartao";

    const topo = document.createElement("div");
    topo.className = "cartao-topo";
    topo.style.backgroundColor = item.cor;

    const numero = document.createElement("span");
    numero.className = "numero";
    numero.textContent = `CURIOSIDADE ${String(indice + 1).padStart(2, "0")}`;

    const emoji = document.createElement("span");
    emoji.className = "cartao-emoji";
    emoji.textContent = item.emoji;
    emoji.setAttribute("aria-hidden", "true");

    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = item.nomeCategoria;

    topo.append(numero, emoji, tag);

    const conteudo = document.createElement("div");
    conteudo.className = "cartao-conteudo";

    const titulo = document.createElement("h3");
    titulo.textContent = item.titulo;

    const resumo = document.createElement("p");
    resumo.textContent = item.resumo;

    const botao = document.createElement("button");
    botao.className = "botao-detalhe";
    botao.type = "button";
    botao.textContent = "Saiba mais →";

    botao.addEventListener("click", () => {
        window.alert(`${item.emoji} ${item.titulo}\n\n${item.detalhe}`);
    });

    conteudo.append(titulo, resumo, botao);
    cartao.append(topo, conteudo);

    return cartao;
}

/* ===== PESQUISAR E FILTRAR ===== */

function atualizarCartoes() {
    const termo = campoPesquisa.value
        .trim()
        .toLocaleLowerCase("pt-BR");

    const encontrados = curiosidades.filter((item) => {
        const correspondeCategoria =
            categoriaAtual === "todos" ||
            item.categoria === categoriaAtual;

        const textoCompleto =
            `${item.titulo} ${item.resumo} ${item.detalhe} ${item.nomeCategoria}`
                .toLocaleLowerCase("pt-BR");

        const correspondePesquisa = textoCompleto.includes(termo);

        return correspondeCategoria && correspondePesquisa;
    });

    grade.replaceChildren();

    encontrados.forEach((item) => {
        const indiceOriginal = curiosidades.indexOf(item);
        grade.appendChild(criarCartao(item, indiceOriginal));
    });

    mensagemVazia.hidden = encontrados.length > 0;
}

/* ===== FILTROS DE CATEGORIA ===== */

botoesCategoria.forEach((botao) => {
    botao.addEventListener("click", () => {
        categoriaAtual = botao.dataset.categoria;

        botoesCategoria.forEach((outroBotao) => {
            const selecionado = outroBotao === botao;
            outroBotao.classList.toggle("ativa", selecionado);
            outroBotao.setAttribute("aria-pressed", String(selecionado));
        });

        atualizarCartoes();
    });

    botao.setAttribute(
        "aria-pressed",
        String(botao.classList.contains("ativa"))
    );
});

/* ===== PESQUISA EM TEMPO REAL ===== */

campoPesquisa.addEventListener("input", atualizarCartoes);

/* ===== LIMPAR PESQUISA ===== */

botaoLimpar.addEventListener("click", () => {
    campoPesquisa.value = "";
    atualizarCartoes();
    campoPesquisa.focus();
});

/* ===== CURIOSIDADE ALEATÓRIA ===== */

botaoAleatorio.addEventListener("click", () => {
    const termo = campoPesquisa.value
        .trim()
        .toLocaleLowerCase("pt-BR");

    const opcoes = curiosidades.filter((item) => {
        const correspondeCategoria =
            categoriaAtual === "todos" ||
            item.categoria === categoriaAtual;

        const textoCompleto =
            `${item.titulo} ${item.resumo} ${item.detalhe} ${item.nomeCategoria}`
                .toLocaleLowerCase("pt-BR");

        return correspondeCategoria && textoCompleto.includes(termo);
    });

    if (opcoes.length === 0) {
        mensagemVazia.hidden = false;
        return;
    }

    const indice = Math.floor(Math.random() * opcoes.length);
    const escolhida = opcoes[indice];

    window.alert(
        `✨ SURPRESA!\n\n${escolhida.emoji} ${escolhida.titulo}\n\n${escolhida.detalhe}`
    );
});

/* ===== ANO AUTOMÁTICO NO RODAPÉ ===== */

document.querySelector("#ano").textContent = new Date().getFullYear();

/* ===== INICIALIZAÇÃO ===== */

atualizarCartoes();
