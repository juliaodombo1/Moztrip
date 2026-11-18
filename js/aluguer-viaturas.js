
document.addEventListener("DOMContentLoaded", function () {

    const lista = document.getElementById("listaViaturas");
    const contador = document.getElementById("contadorViaturas");
    const semViaturas = document.getElementById("semViaturas");

    const pesquisa = document.getElementById("pesquisaViatura");
    const filtroTipo = document.getElementById("filtroTipo");
    const filtroTransmissao = document.getElementById("filtroTransmissao");
    const filtroPreco = document.getElementById("filtroPreco");

    function obterViaturas() {
        try {
            const dados = JSON.parse(localStorage.getItem("viaturas") || "[]");
            return Array.isArray(dados) ? dados : [];
        } catch (erro) {
            console.error("Erro ao carregar viaturas:", erro);
            return [];
        }
    }

    function criarElemento(tag, classe, texto) {
        const elemento = document.createElement(tag);

        if (classe) {
            elemento.className = classe;
        }

        if (texto !== undefined) {
            elemento.textContent = texto;
        }

        return elemento;
    }

    function criarCartaoViatura(viatura) {

        const cartao = criarElemento("article", "viatura-card");

        const imagemContainer = criarElemento("div", "viatura-imagem");
        const imagem = document.createElement("img");

        imagem.src = viatura.imagem || "";
        imagem.alt = `${viatura.marca || ""} ${viatura.modelo || ""}`;
        imagem.loading = "lazy";

        imagem.onerror = function () {
            imagem.src = "https://placehold.co/600x400?text=Viatura";
        };

        const estado = criarElemento(
            "span",
            "viatura-estado",
            viatura.estado || "Disponível"
        );

        imagemContainer.append(imagem, estado);

        const conteudo = criarElemento("div", "viatura-conteudo");

        const titulo = criarElemento(
            "h3",
            "",
            `${viatura.marca || ""} ${viatura.modelo || ""} (${viatura.ano || ""})`
        );

        const empresa = criarElemento(
            "p",
            "viatura-empresa",
            viatura.nomeEmpresa || "Empresa Rent a Car"
        );

        const caracteristicas = criarElemento(
            "div",
            "viatura-caracteristicas"
        );

        const itens = [
            ["fa-users", `${viatura.lugares || "-"} lugares`],
            ["fa-gears", viatura.transmissao || "-"],
            ["fa-gas-pump", viatura.combustivel || "-"]
        ];

        itens.forEach(function (item) {
            const span = document.createElement("span");
            const icone = document.createElement("i");

            icone.className = `fa-solid ${item[0]}`;
            span.append(icone, document.createTextNode(" " + item[1]));

            caracteristicas.appendChild(span);
        });

        const localizacao = criarElemento(
            "p",
            "viatura-localizacao"
        );

        const iconeLocal = document.createElement("i");
        iconeLocal.className = "fa-solid fa-location-dot";

        localizacao.append(
            iconeLocal,
            document.createTextNode(" " + (viatura.localizacao || "Localização não indicada"))
        );

        const preco = criarElemento("p", "viatura-preco");

        preco.textContent =
            Number(viatura.preco || 0).toLocaleString("pt-PT") + " MT ";

        const pequeno = criarElemento("small", "", "/ dia");
        preco.appendChild(pequeno);

        const link = document.createElement("a");
        link.className = "btn-ver-viatura";
        link.href = `perfil-viatura.html?id=${encodeURIComponent(viatura.id)}`;
        link.textContent = "Ver viatura";

        conteudo.append(
            titulo,
            empresa,
            caracteristicas,
            localizacao,
            preco,
            link
        );

        cartao.append(imagemContainer, conteudo);

        return cartao;
    }

    function apresentarViaturas() {

        const todasViaturas = obterViaturas();

        const termo = pesquisa.value.trim().toLowerCase();
        const tipo = filtroTipo.value.toLowerCase();
        const transmissao = filtroTransmissao.value.toLowerCase();
        const precoMaximo = Number(filtroPreco.value);

        const viaturasFiltradas = todasViaturas.filter(function (viatura) {

            const textoPesquisa = [
                viatura.marca,
                viatura.modelo,
                viatura.localizacao,
                viatura.nomeEmpresa
            ].join(" ").toLowerCase();

            const correspondePesquisa = textoPesquisa.includes(termo);

            const correspondeTipo =
                !tipo || String(viatura.tipo || "").toLowerCase() === tipo;

            const correspondeTransmissao =
                !transmissao ||
                String(viatura.transmissao || "").toLowerCase() === transmissao;

            const correspondePreco =
                !precoMaximo || Number(viatura.preco) <= precoMaximo;

            const disponivel =
                String(viatura.estado || "Disponível").toLowerCase() === "disponível";

            return correspondePesquisa &&
                   correspondeTipo &&
                   correspondeTransmissao &&
                   correspondePreco &&
                   disponivel;
        });

        lista.replaceChildren();

        viaturasFiltradas.forEach(function (viatura) {
            lista.appendChild(criarCartaoViatura(viatura));
        });

        contador.textContent =
            viaturasFiltradas.length +
            (viaturasFiltradas.length === 1
                ? " viatura encontrada"
                : " viaturas encontradas");

        semViaturas.hidden = viaturasFiltradas.length !== 0;
    }

    pesquisa.addEventListener("input", apresentarViaturas);
    filtroTipo.addEventListener("change", apresentarViaturas);
    filtroTransmissao.addEventListener("change", apresentarViaturas);
    filtroPreco.addEventListener("change", apresentarViaturas);

    apresentarViaturas();

});
