
document.addEventListener("DOMContentLoaded", function () {

    const lista = document.getElementById("listaPasseios");
    const contador = document.getElementById("contadorPasseios");
    const semPasseios = document.getElementById("semPasseios");

    const pesquisa = document.getElementById("pesquisaPasseio");
    const filtroProvincia = document.getElementById("filtroProvincia");
    const filtroTipo = document.getElementById("filtroTipoPasseio");
    const filtroPreco = document.getElementById("filtroPrecoPasseio");

    if (!lista || !contador || !semPasseios ||
        !pesquisa || !filtroProvincia || !filtroTipo || !filtroPreco) {

        console.error("Erro: elementos da página de passeios não encontrados.");
        return;
    }

    // Obter passeios guardados
    function obterPasseios() {
        try {
            const dados = JSON.parse(localStorage.getItem("passeios") || "[]");
            return Array.isArray(dados) ? dados : [];
        } catch (erro) {
            console.error("Erro ao carregar passeios:", erro);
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

    // Criar cartão
    function criarCartaoPasseio(passeio) {

        const cartao = criarElemento("article", "passeio-card");

        const imagemContainer = criarElemento("div", "passeio-imagem");
        const imagem = document.createElement("img");

        imagem.src = passeio.imagem || passeio.fotografia || "";
        imagem.alt = passeio.nome || passeio.titulo || "Passeio turístico";
        imagem.loading = "lazy";

        imagem.onerror = function () {
            imagem.src = "https://placehold.co/600x400?text=Passeio+Turistico";
        };

        const categoria = criarElemento(
            "span",
            "passeio-categoria",
            passeio.tipo || passeio.categoria || "Passeio"
        );

        imagemContainer.append(imagem, categoria);

        const conteudo = criarElemento("div", "passeio-conteudo");

        const titulo = criarElemento(
            "h3",
            "",
            passeio.nome || passeio.titulo || "Passeio sem nome"
        );

        const organizador = criarElemento(
            "p",
            "passeio-organizador",
            passeio.nomeEmpresa || passeio.nomeGuia ||
            passeio.organizador || "Operador turístico"
        );

        const caracteristicas = criarElemento(
            "div",
            "passeio-caracteristicas"
        );

        const itens = [
            ["fa-clock", passeio.duracao || "Duração não indicada"],
            ["fa-users", passeio.capacidade || "Vagas disponíveis"]
        ];

        itens.forEach(function (item) {
            const span = document.createElement("span");
            const icone = document.createElement("i");

            icone.className = `fa-solid ${item[0]}`;

            span.append(icone, document.createTextNode(" " + item[1]));
            caracteristicas.appendChild(span);
        });

        const localizacao = criarElemento("p", "passeio-localizacao");

        const iconeLocal = document.createElement("i");
        iconeLocal.className = "fa-solid fa-location-dot";

        localizacao.append(
            iconeLocal,
            document.createTextNode(
                " " + (passeio.destino || passeio.localizacao ||
                passeio.provincia || "Localização não indicada")
            )
        );

        const preco = criarElemento("p", "passeio-preco");

        preco.textContent =
            Number(passeio.preco || 0).toLocaleString("pt-PT") + " MT ";

        preco.appendChild(criarElemento("small", "", "/ pessoa"));

        const link = document.createElement("a");

        link.className = "btn-ver-passeio";
        link.href = `perfil-passeio.html?id=${encodeURIComponent(passeio.id || "")}`;
        link.textContent = "Ver passeio";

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

    // Apresentar e filtrar passeios
    function apresentarPasseios() {

        const todosPasseios = obterPasseios();

        const termo = pesquisa.value.trim().toLowerCase();
        const provincia = filtroProvincia.value.toLowerCase();
        const tipo = filtroTipo.value.toLowerCase();
        const precoMaximo = Number(filtroPreco.value);

        const passeiosFiltrados = todosPasseios.filter(function (passeio) {

            const textoPesquisa = [
                passeio.nome,
                passeio.titulo,
                passeio.destino,
                passeio.localizacao,
                passeio.provincia,
                passeio.nomeEmpresa,
                passeio.nomeGuia,
                passeio.tipo,
                passeio.categoria
            ].join(" ").toLowerCase();

            const correspondePesquisa = textoPesquisa.includes(termo);

            const local = String(
                passeio.provincia || passeio.destino ||
                passeio.localizacao || ""
            ).toLowerCase();

            const correspondeProvincia =
                !provincia || local.includes(provincia);

            const categoriaPasseio = String(
                passeio.tipo || passeio.categoria || ""
            ).toLowerCase();

            const correspondeTipo =
                !tipo || categoriaPasseio === tipo;

            const correspondePreco =
                !precoMaximo || Number(passeio.preco || 0) <= precoMaximo;

            const disponivel =
                String(passeio.estado || "Disponível").toLowerCase() === "disponível";

            return correspondePesquisa &&
                   correspondeProvincia &&
                   correspondeTipo &&
                   correspondePreco &&
                   disponivel;
        });

        lista.replaceChildren();

        passeiosFiltrados.forEach(function (passeio) {
            lista.appendChild(criarCartaoPasseio(passeio));
        });

        contador.textContent =
            passeiosFiltrados.length +
            (passeiosFiltrados.length === 1
                ? " passeio encontrado"
                : " passeios encontrados");

        semPasseios.hidden = passeiosFiltrados.length !== 0;
    }

    pesquisa.addEventListener("input", apresentarPasseios);
    filtroProvincia.addEventListener("change", apresentarPasseios);
    filtroTipo.addEventListener("change", apresentarPasseios);
    filtroPreco.addEventListener("change", apresentarPasseios);

    apresentarPasseios();

});
