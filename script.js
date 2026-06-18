document.addEventListener("DOMContentLoaded", function () {
    revealOnScroll();
    atualizarAnoRodape();
    iniciarScrollManual();
    iniciarBotoesLeiaMais();
    iniciarFormularioContato();
});

window.addEventListener("scroll", revealOnScroll);

function atualizarAnoRodape() {
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }
}

function revealOnScroll() {
    const reveals = document.querySelectorAll(".reveal");
    const windowHeight = window.innerHeight;
    const elementVisible = 150;

    reveals.forEach(function (el) {
        const elementTop = el.getBoundingClientRect().top;

        if (elementTop < windowHeight - elementVisible) {
            el.classList.add("active");
        } else {
            el.classList.remove("active");
        }
    });
}

function iniciarBotoesLeiaMais() {
    const botoes = document.querySelectorAll("[data-toggle-texto]");

    botoes.forEach(function (botao) {
        botao.addEventListener("click", function () {
            toggleTexto(botao.dataset.toggleTexto, botao);
        });
    });
}

function toggleTexto(id, botao) {
    const texto = document.getElementById(id);

    if (!texto) {
        return;
    }

    texto.classList.toggle("expanded");

    if (botao) {
        botao.textContent = texto.classList.contains("expanded") ? "Leia menos" : "Leia mais";
    }
}

function iniciarFormularioContato() {
    const form = document.getElementById("contact-form");

    if (!form) {
        return;
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const dados = {
            nome: form.querySelector("#nome").value.trim(),
            email: form.querySelector("#email").value.trim(),
            assunto: form.querySelector("#assunto").value.trim(),
            mensagem: form.querySelector("#mensagem").value.trim(),
            enviadoEm: new Date().toISOString()
        };

        if (!dados.nome || !dados.email || !dados.assunto || !dados.mensagem) {
            alert("Por favor, preencha todos os campos.");
            return;
        }

        salvarMensagemLocal(dados);
        alert("Mensagem enviada com sucesso!");
        form.reset();
    });
}

function salvarMensagemLocal(dados) {
    const chave = "mensagensBoolTechnology";
    const mensagens = JSON.parse(localStorage.getItem(chave) || "[]");

    mensagens.push(dados);
    localStorage.setItem(chave, JSON.stringify(mensagens));
}

function iniciarScrollManual() {
    const links = document.querySelectorAll(".js-scroll");

    links.forEach(function (link) {
        link.addEventListener("click", function (event) {
            event.preventDefault();

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const targetElement = document.querySelector(targetId);

            if (!targetElement) {
                console.warn("Seção não encontrada:", targetId);
                return;
            }

            scrollSuavePara(targetElement);
        });
    });
}

function scrollSuavePara(elemento) {
    const header = document.querySelector(".site-header");
    const headerHeight = header ? header.offsetHeight : 0;

    const posicaoInicial = window.pageYOffset;
    const posicaoDestino = elemento.getBoundingClientRect().top + window.pageYOffset - headerHeight;

    const distancia = posicaoDestino - posicaoInicial;
    const duracao = calcularDuracao(distancia);

    let inicio = null;

    function animarScroll(timestamp) {
        if (inicio === null) {
            inicio = timestamp;
        }

        const tempoDecorrido = timestamp - inicio;
        const progresso = Math.min(tempoDecorrido / duracao, 1);
        const progressoSuavizado = easeInOutCubic(progresso);
        const posicaoAtual = posicaoInicial + distancia * progressoSuavizado;

        window.scrollTo(0, posicaoAtual);

        if (progresso < 1) {
            requestAnimationFrame(animarScroll);
        }
    }

    requestAnimationFrame(animarScroll);
}

function calcularDuracao(distancia) {
    const distanciaAbsoluta = Math.abs(distancia);
    const duracaoMinima = 450;
    const duracaoMaxima = 1200;
    const duracaoCalculada = distanciaAbsoluta * 0.6;

    return Math.min(Math.max(duracaoCalculada, duracaoMinima), duracaoMaxima);
}

function easeInOutCubic(t) {
    if (t < 0.5) {
        return 4 * t * t * t;
    }

    return 1 - Math.pow(-2 * t + 2, 3) / 2;
}
