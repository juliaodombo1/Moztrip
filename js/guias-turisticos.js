
document.addEventListener("DOMContentLoaded", function () {

    const lista = document.getElementById("listaGuias");
    const contador = document.getElementById("contadorGuias");
    const semGuias = document.getElementById("semGuias");

    const pesquisa = document.getElementById("pesquisaGuia");
    const filtroProvincia = document.getElementById("filtroProvincia");

    // =================================
    // CARREGAR GUIAS
    // =================================

    function obterGuias() {

        try {
            const dados = JSON.parse(
                localStorage.getItem("utilizadores") || "[]"
            );

            return Array.isArray(dados)
                ? dados.filter(utilizador => utilizador.tipo === "guia")
                : [];

        } catch (erro) {
            console.error("Erro ao carregar guias:", erro);
            return [];
        }
    }

    // =================================
    // CRIAR ELEMENTOS
    // =================================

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

    // =================================
    // CARREGAR PROVÍNCIAS
    // =================================

    function carregarProvincias(guias) {

        const provincias = [
            ...new Set(
                guias
                    .map(guia => guia.localizacao)
                    .filter(Boolean)
            )
        ];

        provincias.sort((a, b) => a.localeCompare(b, "pt"));

        filtroProvincia.innerHTML =
            '<option value="">Todas as províncias</option>';

        provincias.forEach(function (provincia) {

            const option = document.createElement("option");

            option.value = provincia.toLowerCase().trim();
            option.textContent = provincia;

            filtroProvincia.appendChild(option);

        });
    }

    // =================================
    // CRIAR CARTÃO DO GUIA
    // =================================

    function criarCartaoGuia(guia, todosUtilizadores) {

        const cartao = criarElemento("article", "guia-card");

        // IMAGEM
        const imagemContainer = criarElemento("div", "guia-imagem");

        const fotografia = guia.fotografia || guia.imagem || "";

        if (fotografia) {

            const imagem = document.createElement("img");

            imagem.src = fotografia;
            imagem.alt = guia.nome || "Guia turístico";
            imagem.loading = "lazy";

            imagem.onerror = function () {
                imagem.remove();

                const placeholder = criarElemento(
                    "i",
                    "fa-solid fa-user-tie guia-imagem-placeholder"
                );

                imagemContainer.appendChild(placeholder);
            };

            imagemContainer.appendChild(imagem);

        } else {

            const placeholder = criarElemento(
                "i",
                "fa-solid fa-user-tie guia-imagem-placeholder"
            );

            imagemContainer.appendChild(placeholder);
        }

        // ESTADO
        const estado = criarElemento(
            "span",
            "guia-estado",
            guia.estado || "Guia turístico"
        );

        imagemContainer.appendChild(estado);

        // CONTEÚDO
        const conteudo = criarElemento("div", "guia-conteudo");

        const nome = criarElemento(
            "h3",
            "",
            guia.nome || "Guia turístico"
        );

        const identificacao = criarElemento(
            "p",
            "guia-identificacao",
            guia.numeroGuia
                ? `N.º profissional: ${guia.numeroGuia}`
                : "Identificação profissional não indicada"
        );

        // CARACTERÍSTICAS
        const caracteristicas = criarElemento(
            "div",
            "guia-caracteristicas"
        );

        const itens = [
            ["fa-user-tie", "Guia turístico"],
            ["fa-id-card", guia.numeroGuia ? "Registado" : "Sem número"]
        ];

        itens.forEach(function (item) {

            const span = document.createElement("span");
            const icone = document.createElement("i");

            icone.className = `fa-solid ${item[0]}`;

            span.append(
                icone,
                document.createTextNode(" " + item[1])
            );

            caracteristicas.appendChild(span);

        });

        // LOCALIZAÇÃO
        const localizacao = criarElemento(
            "p",
            "guia-localizacao"
        );

        const iconeLocal = document.createElement("i");
        iconeLocal.className = "fa-solid fa-location-dot";

        localizacao.append(
            iconeLocal,
            document.createTextNode(
                " " + (guia.localizacao || "Localização não indicada")
            )
        );

        // BOTÃO
        const link = document.createElement("a");

        link.className = "btn-ver-guia";
        link.href = "perfil-guia.html";
        link.textContent = "Ver perfil";

        link.addEventListener("click", function () {

            const indice = todosUtilizadores.indexOf(guia);

            localStorage.setItem(
                "guiaSelecionado",
                String(indice)
            );

        });

        conteudo.append(
            nome,
            identificacao,
            caracteristicas,
            localizacao,
            link
        );

        cartao.append(
            imagemContainer,
            conteudo
        );

        return cartao;
    }

    // =================================
    // APRESENTAR E FILTRAR GUIAS
    // =================================

    function apresentarGuias() {

        const utilizadores = obterGuias();
        const todosUtilizadores = JSON.parse(
            localStorage.getItem("utilizadores") || "[]"
        );

        const termo = pesquisa.value.trim().toLowerCase();
        const provincia = filtroProvincia.value;

        const resultado = utilizadores.filter(function (guia) {

            const nome = (guia.nome || "").toLowerCase();

            const localizacao = (guia.localizacao || "")
                .toLowerCase()
                .trim();

            const correspondePesquisa =
                nome.includes(termo) ||
                localizacao.includes(termo);

            const correspondeProvincia =
                !provincia || localizacao === provincia;

            return correspondePesquisa && correspondeProvincia;
        });

        lista.replaceChildren();

        resultado.forEach(function (guia) {

            lista.appendChild(
                criarCartaoGuia(guia, todosUtilizadores)
            );

        });

        contador.textContent =
            resultado.length +
            (resultado.length === 1
                ? " guia encontrado"
                : " guias encontrados");

        semGuias.hidden = resultado.length !== 0;
    }

    // =================================
    // EVENTOS
    // =================================

    pesquisa.addEventListener("input", apresentarGuias);
    filtroProvincia.addEventListener("change", apresentarGuias);

    // =================================
    // INICIALIZAÇÃO
    // =================================

    const guias = obterGuias();

    carregarProvincias(guias);
    apresentarGuias();

});
