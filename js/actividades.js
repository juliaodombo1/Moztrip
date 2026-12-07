
document.addEventListener("DOMContentLoaded", function () {

    const lista = document.getElementById("listaActividades");
    const contador = document.getElementById("contadorActividades");
    const semActividades = document.getElementById("semActividades");

    const pesquisa = document.getElementById("pesquisaActividade");
    const filtroProvincia = document.getElementById("filtroProvincia");
    const filtroCategoria = document.getElementById("filtroCategoriaActividade");
    const filtroPreco = document.getElementById("filtroPrecoActividade");

    if (!lista || !contador || !semActividades ||
        !pesquisa || !filtroProvincia || !filtroCategoria || !filtroPreco) {

        console.error("Erro: elementos da página de actividades não encontrados.");
        return;
    }

    // Obter actividades guardadas
    function obterActividades() {
        try {
            const dados = JSON.parse(localStorage.getItem("actividades") || "[]");
            return Array.isArray(dados) ? dados : [];
        } catch (erro) {
            console.error("Erro ao carregar actividades:", erro);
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

    // Criar cartão de actividade
    function criarCartaoActividade(actividade) {

        const cartao = criarElemento("article", "actividade-card");

        const imagemContainer = criarElemento("div", "actividade-imagem");
        const imagem = document.createElement("img");

        imagem.src = actividade.imagem || actividade.fotografia || "";
        imagem.alt = actividade.nome || actividade.titulo || "Actividade turística";
        imagem.loading = "lazy";

        imagem.onerror = function () {
            imagem.src = "https://placehold.co/600x400?text=Actividade";
        };

        const categoria = criarElemento(
            "span",
            "actividade-categoria",
            actividade.categoria || actividade.tipo || "Actividade"
        );

        imagemContainer.append(imagem, categoria);

        const conteudo = criarElemento("div", "actividade-conteudo");

        const titulo = criarElemento(
            "h3",
            "",
            actividade.nome || actividade.titulo || "Actividade sem nome"
        );

        const organizador = criarElemento(
            "p",
            "actividade-organizador",
            actividade.nomeEmpresa || actividade.organizador ||
            "Organizador turístico"
        );

        const caracteristicas = criarElemento(
            "div",
            "actividade-caracteristicas"
        );

        const itens = [
            ["fa-clock", actividade.duracao || "Duração não indicada"],
            ["fa-users", actividade.capacidade || "Vagas disponíveis"]
        ];

        itens.forEach(function (item) {
            const span = document.createElement("span");
            const icone = document.createElement("i");

            icone.className = `fa-solid ${item[0]}`;

            span.append(icone, document.createTextNode(" " + item[1]));
            caracteristicas.appendChild(span);
        });

        const localizacao = criarElemento("p", "actividade-localizacao");

        const iconeLocal = document.createElement("i");
        iconeLocal.className = "fa-solid fa-location-dot";

        localizacao.append(
            iconeLocal,
            document.createTextNode(
                " " + (actividade.localizacao || actividade.provincia ||
                actividade.destino || "Localização não indicada")
            )
        );

        const preco = criarElemento("p", "actividade-preco");

        preco.textContent =
            Number(actividade.preco || 0).toLocaleString("pt-PT") + " MT ";

        preco.appendChild(criarElemento("small", "", "/ pessoa"));

        const link = document.createElement("a");

        link.className = "btn-ver-actividade";
        link.href = `perfil-actividade.html?id=${encodeURIComponent(actividade.id || "")}`;
        link.textContent = "Ver actividade";

        conteudo.append(
            titulo,
            organizador,
            caracteristicas,
            localizacao,
            preco,
            link
        );

        cartao.append(imagemContainer, conteudo);

        return cartao;
    }

    // Apresentar e filtrar actividades
    function apresentarActividades() {

        const todasActividades = obterActividades();

        const termo = pesquisa.value.trim().toLowerCase();
        const provincia = filtroProvincia.value.toLowerCase();
        const categoria = filtroCategoria.value.toLowerCase();
        const precoMaximo = Number(filtroPreco.value);

        const actividadesFiltradas = todasActividades.filter(function (actividade) {

            const textoPesquisa = [
                actividade.nome,
                actividade.titulo,
                actividade.localizacao,
                actividade.provincia,
                actividade.destino,
                actividade.categoria,
                actividade.tipo,
                actividade.nomeEmpresa,
                actividade.organizador
            ].join(" ").toLowerCase();

            const correspondePesquisa = textoPesquisa.includes(termo);

            const local = String(
                actividade.provincia || actividade.localizacao ||
                actividade.destino || ""
            ).toLowerCase();

            const correspondeProvincia =
                !provincia || local.includes(provincia);

            const tipoActividade = String(
                actividade.categoria || actividade.tipo || ""
            ).toLowerCase();

            const correspondeCategoria =
                !categoria || tipoActividade === categoria;

            const correspondePreco =
                !precoMaximo || Number(actividade.preco || 0) <= precoMaximo;

            const disponivel =
                String(actividade.estado || "Disponível").toLowerCase() === "disponível";

            return correspondePesquisa &&
                   correspondeProvincia &&
                   correspondeCategoria &&
                   correspondePreco &&
                   disponivel;
        });

        lista.replaceChildren();

        actividadesFiltradas.forEach(function (actividade) {
            lista.appendChild(criarCartaoActividade(actividade));
        });

        contador.textContent =
            actividadesFiltradas.length +
            (actividadesFiltradas.length === 1
                ? " actividade encontrada"
                : " actividades encontradas");

        semActividades.hidden = actividadesFiltradas.length !== 0;
    }

    pesquisa.addEventListener("input", apresentarActividades);
    filtroProvincia.addEventListener("change", apresentarActividades);
    filtroCategoria.addEventListener("change", apresentarActividades);
    filtroPreco.addEventListener("change", apresentarActividades);

    apresentarActividades();

});
