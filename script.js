// ==========================
// CARRINHO
// ==========================

let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

const itensCarrinho = document.getElementById("itens");
const totalElemento = document.getElementById("total");
const contador = document.getElementById("contador");
const painelCarrinho = document.getElementById("carrinho");

// ==========================
// ABRIR / FECHAR CARRINHO
// ==========================

function toggleCarrinho() {
    painelCarrinho.classList.toggle("ativo");
}

// ==========================
// ADICIONAR PRODUTO
// ==========================

function adicionarCarrinho(nome, preco) {

    const existente = carrinho.find(
        item => item.nome === nome
    );

    if (existente) {
        existente.quantidade++;
    } else {
        carrinho.push({
            nome,
            preco,
            quantidade: 1
        });
    }

    salvarCarrinho();
    atualizarCarrinho();

    mostrarMensagem(
        `${nome} adicionado ao carrinho`
    );
}

// ==========================
// REMOVER
// ==========================

function removerItem(index) {

    carrinho.splice(index, 1);

    salvarCarrinho();
    atualizarCarrinho();
}

// ==========================
// AUMENTAR
// ==========================

function aumentarQuantidade(index) {

    carrinho[index].quantidade++;

    salvarCarrinho();
    atualizarCarrinho();
}

// ==========================
// DIMINUIR
// ==========================

function diminuirQuantidade(index) {

    if (carrinho[index].quantidade > 1) {

        carrinho[index].quantidade--;

    } else {

        carrinho.splice(index, 1);

    }

    salvarCarrinho();
    atualizarCarrinho();
}

// ==========================
// SALVAR
// ==========================

function salvarCarrinho() {

    localStorage.setItem(
        "carrinho",
        JSON.stringify(carrinho)
    );
}

// ==========================
// ATUALIZAR CARRINHO
// ==========================

function atualizarCarrinho() {

    if (!itensCarrinho) return;

    itensCarrinho.innerHTML = "";

    let total = 0;
    let quantidadeTotal = 0;

    carrinho.forEach((item, index) => {

        const subtotal =
            item.preco * item.quantidade;

        total += subtotal;
        quantidadeTotal += item.quantidade;

        itensCarrinho.innerHTML += `

        <div class="item-carrinho">

            <strong>${item.nome}</strong>

            <p>
                R$ ${item.preco.toFixed(2)}
            </p>

            <div style="
                display:flex;
                gap:10px;
                margin-top:10px;
                align-items:center;
            ">

                <button onclick="diminuirQuantidade(${index})">
                    -
                </button>

                <span>
                    ${item.quantidade}
                </span>

                <button onclick="aumentarQuantidade(${index})">
                    +
                </button>

                <button onclick="removerItem(${index})">
                    🗑
                </button>

            </div>

            <p style="margin-top:10px;">
                Subtotal:
                R$ ${subtotal.toFixed(2)}
            </p>

        </div>

        `;
    });

    totalElemento.innerHTML =
        `Total: R$ ${total.toFixed(2)}`;

    contador.innerHTML =
        quantidadeTotal;
}

// ==========================
// FINALIZAR PEDIDO
// ==========================

function finalizarPedido() {

    if (carrinho.length === 0) {

        alert("Seu carrinho está vazio!");

        return;
    }

    let mensagem =
        "🍧 *Pedido - Açaí Expresso da Lara*%0A%0A";

    let total = 0;

    carrinho.forEach(item => {

        const subtotal =
            item.preco * item.quantidade;

        total += subtotal;

        mensagem +=
            `• ${item.nome}%0A`;

        mensagem +=
            `Quantidade: ${item.quantidade}%0A`;

        mensagem +=
            `Subtotal: R$ ${subtotal.toFixed(2)}%0A%0A`;
    });

    mensagem +=
        `💰 *TOTAL:* R$ ${total.toFixed(2)}%0A%0A`;

    mensagem +=
        "Olá, gostaria de fazer este pedido.";

    const telefone =
        "5563984881351";

    const url =
        `https://wa.me/${telefone}?text=${mensagem}`;

    window.open(url, "_blank");
}

// ==========================
// MENSAGEM BONITA
// ==========================

function mostrarMensagem(texto) {

    const aviso =
        document.createElement("div");

    aviso.innerText = texto;

    aviso.style.position = "fixed";
    aviso.style.bottom = "30px";
    aviso.style.right = "30px";
    aviso.style.background = "#6a0dad";
    aviso.style.color = "#fff";
    aviso.style.padding = "15px 25px";
    aviso.style.borderRadius = "12px";
    aviso.style.zIndex = "99999";
    aviso.style.boxShadow =
        "0 5px 15px rgba(0,0,0,.25)";

    document.body.appendChild(aviso);

    setTimeout(() => {
        aviso.remove();
    }, 2500);
}

// ==========================
// MAPA
// ==========================

function toggleMapa() {

    const mapa =
        document.getElementById("mapa");

    if (!mapa) return;

    if (
        mapa.style.display === "none" ||
        mapa.style.display === ""
    ) {

        mapa.style.display = "block";

        mapa.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    } else {

        mapa.style.display = "none";
    }
}

// ==========================
// CONTADORES
// ==========================

const numeros =
    document.querySelectorAll("[data-numero]");

function animarNumeros() {

    numeros.forEach(numero => {

        const alvo =
            parseInt(
                numero.getAttribute("data-numero")
            );

        let atual = 0;

        const incremento =
            alvo / 100;

        const timer = setInterval(() => {

            atual += incremento;

            if (atual >= alvo) {

                numero.innerText = alvo;

                clearInterval(timer);

            } else {

                numero.innerText =
                    Math.floor(atual);

            }

        }, 20);

    });
}

let numerosAnimados = false;

const observerNumeros =
new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (
            entry.isIntersecting &&
            !numerosAnimados
        ) {

            animarNumeros();

            numerosAnimados = true;
        }

    });

});

const secaoNumeros =
document.querySelector(".numeros");

if (secaoNumeros) {

    observerNumeros.observe(
        secaoNumeros
    );
}

// ==========================
// ANIMAÇÃO AO ROLAR
// ==========================

const observer =
new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";

            entry.target.style.transform =
                "translateY(0px)";
        }

    });

}, {
    threshold: 0.1
});

document.querySelectorAll("section")
.forEach(secao => {

    secao.style.opacity = "0";

    secao.style.transform =
        "translateY(40px)";

    secao.style.transition =
        ".8s ease";

    observer.observe(secao);
});

// ==========================
// FECHAR CARRINHO
// ==========================

document.addEventListener(
"click",
function(e){

    const clicouCarrinho =
        painelCarrinho &&
        painelCarrinho.contains(e.target);

    const clicouBotao =
        e.target.closest(".carrinho-btn");

    if (
        painelCarrinho &&
        painelCarrinho.classList.contains("ativo") &&
        !clicouCarrinho &&
        !clicouBotao
    ) {

        painelCarrinho.classList.remove("ativo");
    }
});

// ==========================
// WHATSAPP FLUTUANTE
// ==========================

const whatsapp =
document.createElement("a");

whatsapp.href =
"https://wa.me/5563984881351";

whatsapp.target = "_blank";

whatsapp.className =
"whatsapp-float";

whatsapp.innerHTML =
"💬";

document.body.appendChild(
    whatsapp
);

// ==========================
// INICIAR
// ==========================

atualizarCarrinho();