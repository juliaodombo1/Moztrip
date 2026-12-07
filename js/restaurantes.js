
document.addEventListener("DOMContentLoaded", function () {

    const lista = document.getElementById("listaRestaurantes");
    const contador = document.getElementById("contadorRestaurantes");
    const semRestaurantes = document.getElementById("semRestaurantes");

    const pesquisa = document.getElementById("pesquisaRestaurante");
    const filtroProvincia = document.getElementById("filtroProvincia");
    const filtroCozinha = document.getElementById("filtroCozinha");
    const filtroPreco = document.getElementById("filtroPrecoRestaurante");

    if (!lista || !contador || !semRestaurantes ||
        !pesquisa || !filtroProvincia || !filtroCozinha || !filtroPreco) {

        console.error("Erro: elementos da página de restaurantes não encontrados.");
        return;
    }

    // Obter restaurantes guardados
    function obterRestaurantes() {
        try {
            const dados = JSON.parse(localStorage.getItem("restaurantes") || "[]");
            return Array.isArray(dados) ? dados : [];
        } catch (erro) {
            console.error("Erro ao carregar restaurantes:", erro);
            return [];
        }
    }

    // Criar elemento HTML
    function criarElemento(tag, classe, texto) {
        const elemento = document.createElement(tag);

        if (classe) elemento.className = classe;
        if (texto !== undefined) elemento.textContent = texto;

        return elemento;
    }

    // Criar cartão de restaurante
    function criarCartaoRestaurante(restaurante) {

        const cartao = criarElemento("article", "restaurante-card");

        const imagemContainer = criarElemento("div", "restaurante-imagem");
        const imagem = document.createElement("img");

        imagem.src = restaurante.imagem || restaurante.fotografia || "";
        imagem.alt = restaurante.nome || restaurante.nomeEmpresa || "Restaurante";
        imagem.loading = "lazy";

        imagem.onerror = function () {
            imagem.src = "https://placehold.co/600x400?text=Restaurante";
        };

        const categoria = criarElemento(
            "span",
            "restaurante-categoria",
            restaurante.cozinha || restaurante.categoria || "Restaurante"
        );

        imagemContainer.append(imagem, categoria);

        const conteudo = criarElemento("div", "restaurante-conteudo");

        const titulo = criarElemento(
            "h3",
            "",
            restaurante.nome || restaurante.nomeEmpresa || "Restaurante sem nome"
        );

        const tipo = criarElemento(
            "p",
            "restaurante-tipo",
            restaurante.cozinha || restaurante.tipoCozinha ||
            "Cozinha não indicada"
        );

        const caracteristicas = criarElemento(
            "div",
            "restaurante-caracteristicas"
        );

        const itens = [
            ["fa-utensils", restaurante.especialidade || "Gastronomia"],
            ["fa-clock", restaurante.horario || "Horário não indicado"]
        ];

        itens.forEach(function (item) {
            const span = document.createElement("span");
            const icone = document.createElement("i");

            icone.className = `fa-solid ${item[0]}`;

            span.append(icone, document.createTextNode(" " + item[1]));
            caracteristicas.appendChild(span);
        });

        const localizacao = criarElemento("p", "restaurante-localizacao");

        const iconeLocal = document.createElement("i");
        iconeLocal.className = "fa-solid fa-location-dot";

        localizacao.append(
            iconeLocal,
            document.createTextNode(
                " " + (restaurante.localizacao || restaurante.provincia ||
                "Localização não indicada")
            )
        );

        const preco = criarElemento("p", "restaurante-preco");

        const faixaPreco = restaurante.faixaPreco || restaurante.nivelPreco;

        if (faixaPreco) {
            preco.textContent = faixaPreco;
        } else if (restaurante.precoMedio) {
            preco.textContent =
                Number(restaurante.precoMedio).toLocaleString("pt-PT") + " MT ";

            preco.appendChild(criarElemento("small", "", "/ preço médio"));
        } else {
            preco.textContent = "Preço sob consulta";
        }

        const link = document.createElement("a");

        link.className = "btn-ver-restaurante";
        link.href = `perfil-restaurante.html?id=${encodeURIComponent(restaurante.id || "")}`;
        link.textContent = "Ver restaurante";

        conteudo.append(
            titulo,
            tipo,
            caracteristicas,
            localizacao,
            preco,
            link
        );

        cartao.append(imagemContainer, conteudo);

        return cartao;
    }

    // Apresentar e filtrar restaurantes
    function apresentarRestaurantes() {

        const todosRestaurantes = obterRestaurantes();

        const termo = pesquisa.value.trim().toLowerCase();
        const provincia = filtroProvincia.value.toLowerCase();
        const cozinha = filtroCozinha.value.toLowerCase();
        const faixaPreco = filtroPreco.value.toLowerCase();

        const restaurantesFiltrados = todosRestaurantes.filter(function (restaurante) {

            const textoPesquisa = [
                restaurante.nome,
                restaurante.nomeEmpresa,
                restaurante.localizacao,
                restaurante.provincia,
                restaurante.cozinha,
                restaurante.tipoCozinha,
                restaurante.especialidade
            ].join(" ").toLowerCase();

            const correspondePesquisa = textoPesquisa.includes(termo);

            const local = String(
                restaurante.provincia || restaurante.localizacao || ""
            ).toLowerCase();

            const correspondeProvincia =
                !provincia || local.includes(provincia);

            const tipoCozinha = String(
                restaurante.cozinha || restaurante.tipoCozinha || ""
            ).toLowerCase();

            const correspondeCozinha =
                !cozinha || tipoCozinha === cozinha;

            const nivel = String(
                restaurante.faixaPreco || restaurante.nivelPreco || ""
            ).toLowerCase();

            const correspondePreco =
                !faixaPreco || nivel === faixaPreco;

            const disponivel =
                String(restaurante.estado || "Disponível").toLowerCase() === "disponível";

            return correspondePesquisa &&
                   correspondeProvincia &&
                   correspondeCozinha &&
                   correspondePreco &&
                   disponivel;
        });

        lista.replaceChildren();

        restaurantesFiltrados.forEach(function (restaurante) {
            lista.appendChild(criarCartaoRestaurante(restaurante));
        });

        contador.textContent =
            restaurantesFiltrados.length +
            (restaurantesFiltrados.length === 1
                ? " restaurante encontrado"
                : " restaurantes encontrados");

        semRestaurantes.hidden = restaurantesFiltrados.length !== 0;
    }

    pesquisa.addEventListener("input", apresentarRestaurantes);
    filtroProvincia.addEventListener("change", apresentarRestaurantes);
    filtroCozinha.addEventListener("change", apresentarRestaurantes);
    filtroPreco.addEventListener("change", apresentarRestaurantes);

    apresentarRestaurantes();

});
