
document.addEventListener("DOMContentLoaded", function () {
    const listaHoteis = document.getElementById("listaHoteis");
    const contadorHoteis = document.getElementById("contadorHoteis");
    const pesquisaHotel = document.getElementById("pesquisaHotel");

    function obterHoteis() {
        try {
            const dados = JSON.parse(
                localStorage.getItem("utilizadores") || "[]"
            );

            if (!Array.isArray(dados)) {
                return [];
            }

            return dados.filter(function (utilizador) {
                return (
                    utilizador &&
                    String(utilizador.tipo || "").toLowerCase() === "hotel"
                );
            });
        } catch (erro) {
            console.error("Erro ao carregar hotéis:", erro);
            return [];
        }
    }

   
function criarCartaoHotel(hotel) {
    const cartao = document.createElement("article");
    cartao.className = "card-moztrip cartao-hotel";
    cartao.tabIndex = 0;
    cartao.setAttribute("role", "link");

    const imagem = document.createElement("img");

    // Por enquanto, usamos uma imagem de reserva.
    // Mais tarde podemos usar as fotografias reais dos hotéis.
    imagem.src = "../images/hero/banner.jpg";
    imagem.alt = hotel.nome || "Hotel MozTrip";
    imagem.loading = "lazy";

    const conteudo = document.createElement("div");
    conteudo.className = "card-moztrip-info";

    const nome = document.createElement("h3");
    nome.textContent = hotel.nome || "Hotel sem nome";

    const localizacao = document.createElement("p");
    localizacao.textContent =
        hotel.localizacao || "Localização não indicada";

    const meta = document.createElement("div");
    meta.className = "card-moztrip-meta";

    const estado = document.createElement("span");
    estado.innerHTML = '<i class="fa-solid fa-hotel"></i> Hotel';

    meta.appendChild(estado);

    conteudo.append(nome, localizacao, meta);
    cartao.append(imagem, conteudo);

    function abrirPerfil() {
        if (!hotel.email) {
            alert("Este hotel não tem um email associado.");
            return;
        }

        window.location.href =
            "perfil-hotel.html?email=" +
            encodeURIComponent(hotel.email);
    }

    cartao.addEventListener("click", abrirPerfil);

    cartao.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            abrirPerfil();
        }
    });

    return cartao;
}

    function mostrarHoteis() {
        const todosHoteis = obterHoteis();

        const termo = pesquisaHotel.value
            .trim()
            .toLowerCase();

        const hoteisFiltrados = todosHoteis.filter(function (hotel) {
            const nome = String(hotel.nome || "").toLowerCase();
            const localizacao = String(
                hotel.localizacao || ""
            ).toLowerCase();

            return nome.includes(termo) ||
                   localizacao.includes(termo);
        });

        contadorHoteis.textContent =
            todosHoteis.length === 1
                ? "1 hotel"
                : `${todosHoteis.length} hotéis`;

        listaHoteis.replaceChildren();

        if (hoteisFiltrados.length === 0) {
            const mensagem = document.createElement("div");
            mensagem.className = "sem-hoteis";

            const icone = document.createElement("i");
            icone.className = "fa-solid fa-hotel";

            const titulo = document.createElement("h3");
            titulo.textContent = termo
                ? "Nenhum hotel encontrado"
                : "Ainda não existem hotéis registados";

            const texto = document.createElement("p");
            texto.textContent = termo
                ? "Experimenta pesquisar por outro nome ou localização."
                : "Quando um estabelecimento criar uma conta do tipo Hotel, aparecerá aqui.";

            mensagem.append(icone, titulo, texto);
            listaHoteis.appendChild(mensagem);
            return;
        }

        hoteisFiltrados.forEach(function (hotel) {
            listaHoteis.appendChild(criarCartaoHotel(hotel));
        });
    }

    pesquisaHotel.addEventListener("input", mostrarHoteis);

    mostrarHoteis();
});
