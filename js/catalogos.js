
document.addEventListener("DOMContentLoaded", () => {

    const tipoPagina = document.body.dataset.catalogo;

    const configuracoes = {
        transfers: {
            tipos: ["transfer", "transfers", "transporte", "transportes", "motorista"],
            icone: "fa-car",
            tituloVazio: "Ainda não existem serviços de transfer",
            textoVazio: "Quando forem registados prestadores de transfers, aparecerão aqui."
        },

        restaurantes: {
            tipos: ["restaurante"],
            icone: "fa-utensils",
            tituloVazio: "Ainda não existem restaurantes",
            textoVazio: "Os restaurantes registados no MozTrip aparecerão aqui."
        },

        guias: {
            tipos: ["guia"],
            icone: "fa-user-tie",
            tituloVazio: "Ainda não existem guias turísticos",
            textoVazio: "Os guias turísticos registados no MozTrip aparecerão aqui."
        }
    };

    const config = configuracoes[tipoPagina];

    if (!config) return;

    const lista = document.getElementById("listaCatalogo");
    const contador = document.getElementById("contadorResultados");
    const pesquisa = document.getElementById("pesquisaCatalogo");
    const filtroLocalizacao = document.getElementById("filtroLocalizacao");
    const filtroCategoria = document.getElementById("filtroCategoria");

    // Categorias disponíveis para os guias turísticos
    const categoriasGuias = [
        "Cultural",
        "Aventura",
        "Safári e Vida Selvagem",
        "Praia e Mar",
        "Ecoturismo",
        "Histórico",
        "Religioso",
        "Gastronómico",
        "Rural e Comunitário",
        "Urbano",
        "Fotográfico",
        "Polivalente"
    ];

    // Províncias de Moçambique
    const provincias = [
        "Cabo Delgado",
        "Gaza",
        "Inhambane",
        "Manica",
        "Maputo",
        "Cidade de Maputo",
        "Nampula",
        "Niassa",
        "Sofala",
        "Tete",
        "Zambézia"
    ];

    function lerUtilizadores() {
        try {
            const dados = JSON.parse(localStorage.getItem("utilizadores") || "[]");
            return Array.isArray(dados) ? dados : [];
        } catch (erro) {
            console.error("Erro ao ler utilizadores:", erro);
            return [];
        }
    }

    function escapar(valor) {
        return String(valor ?? "").replace(/[&<>"']/g, caracter => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[caracter]);
    }

    function normalizarTexto(valor) {
        return String(valor || "").trim().toLowerCase();
    }

    function normalizarTelefone(telefone) {
        let numero = String(telefone || "").replace(/\D/g, "");

        if (numero.startsWith("00")) {
            numero = numero.slice(2);
        }

        if (numero.startsWith("258")) {
            return numero;
        }

        if (numero.length === 9) {
            return "258" + numero;
        }

        return numero;
    }

    function obterImagem(utilizador) {
        return utilizador.fotografia ||
               utilizador.imagem ||
               utilizador.foto ||
               utilizador.logo ||
               "";
    }

    function obterNome(utilizador) {
        return utilizador.nome ||
               utilizador.nomeEmpresa ||
               utilizador.nomeRestaurante ||
               utilizador.nomeCompleto ||
               "Prestador de serviços";
    }

    function obterLocalizacao(utilizador) {
        return utilizador.localizacao ||
               utilizador.provincia ||
               utilizador.cidade ||
               "Moçambique";
    }

    function obterDescricao(utilizador) {
        return utilizador.descricao ||
               utilizador.apresentacao ||
               utilizador.sobre ||
               "Consulte este prestador para conhecer os serviços disponíveis.";
    }

    // Obtém uma ou várias categorias do prestador
    function obterCategorias(utilizador) {

        let categorias = utilizador.categoria ||
                         utilizador.especialidade ||
                         utilizador.tipoServico ||
                         [];

        if (Array.isArray(categorias)) {
            return categorias.map(c => String(c).trim()).filter(Boolean);
        }

        if (typeof categorias === "string") {
            return categorias
                .split(/[,;|]/)
                .map(c => c.trim())
                .filter(Boolean);
        }

        return [];
    }

    function obterCartao(utilizador) {
        const nome = escapar(obterNome(utilizador));
        const localizacao = escapar(obterLocalizacao(utilizador));
        const descricao = escapar(obterDescricao(utilizador));
        const categorias = obterCategorias(utilizador);
        const telefone = normalizarTelefone(utilizador.telefone);
        const imagem = obterImagem(utilizador);

        const imagemHTML = imagem
            ? `<img src="${escapar(imagem)}" alt="${nome}" onerror="this.parentElement.innerHTML='<div class=\\'card-imagem-placeholder\\'><i class=\\'fa-solid ${config.icone}\\'></i></div>'">`
            : `<div class="card-imagem-placeholder"><i class="fa-solid ${config.icone}"></i></div>`;

        const detalhes = [];

        categorias.forEach(categoria => {
            detalhes.push(`
                <span>
                    <i class="fa-solid fa-tag"></i>
                    ${escapar(categoria)}
                </span>
            `);
        });

        if (utilizador.email) {
            detalhes.push(`
                <span>
                    <i class="fa-solid fa-envelope"></i>
                    ${escapar(utilizador.email)}
                </span>
            `);
        }

        const contactoHTML = telefone
            ? `<a class="card-contacto" href="https://wa.me/${telefone}" target="_blank" rel="noopener noreferrer">
                    <i class="fa-brands fa-whatsapp"></i> Contactar
               </a>`
            : `<span class="card-contacto">Contacto não disponível</span>`;

        return `
            <article class="catalogo-card">

                <div class="card-imagem">
                    ${imagemHTML}
                </div>

                <div class="card-conteudo">

                    <h3>${nome}</h3>

                    <div class="card-localizacao">
                        <i class="fa-solid fa-location-dot"></i>
                        ${localizacao}
                    </div>

                    <p class="card-descricao">${descricao}</p>

                    <div class="card-detalhes">
                        ${detalhes.join("")}
                    </div>

                    ${contactoHTML}

                </div>

            </article>
        `;
    }

    function obterRegistos() {
        const utilizadores = lerUtilizadores();

        return utilizadores.filter(utilizador => {
            const tipo = normalizarTexto(utilizador.tipo);
            return config.tipos.includes(tipo);
        });
    }

    // Carregar províncias e localizações
    function carregarOpcoesLocalizacao(registos) {

        if (tipoPagina === "guias") {

            const valorAtual = filtroLocalizacao.value;

            filtroLocalizacao.innerHTML = `
                <option value="">Todas as províncias</option>
                ${provincias.map(provincia =>
                    `<option value="${escapar(provincia)}">${escapar(provincia)}</option>`
                ).join("")}
            `;

            filtroLocalizacao.value = provincias.includes(valorAtual)
                ? valorAtual
                : "";

            return;
        }

        const locais = [...new Set(
            registos.map(obterLocalizacao)
                .filter(local => local && local !== "Moçambique")
        )].sort();

        const valorAtual = filtroLocalizacao.value;

        filtroLocalizacao.innerHTML = `
            <option value="">Todas as localizações</option>
            ${locais.map(local =>
                `<option value="${escapar(local)}">${escapar(local)}</option>`
            ).join("")}
        `;

        filtroLocalizacao.value = locais.includes(valorAtual) ? valorAtual : "";
    }

    // Carregar categorias
    function carregarOpcoesCategoria(registos) {

        if (tipoPagina === "guias") {

            const valorAtual = filtroCategoria.value;

            filtroCategoria.innerHTML = `
                <option value="">Todas as categorias</option>
                ${categoriasGuias.map(categoria =>
                    `<option value="${escapar(categoria)}">${escapar(categoria)}</option>`
                ).join("")}
            `;

            filtroCategoria.value = categoriasGuias.includes(valorAtual)
                ? valorAtual
                : "";

            return;
        }

        const categorias = [...new Set(
            registos.flatMap(obterCategorias).filter(Boolean)
        )].sort();

        const valorAtual = filtroCategoria.value;

        filtroCategoria.innerHTML = `
            <option value="">Todas as categorias</option>
            ${categorias.map(categoria =>
                `<option value="${escapar(categoria)}">${escapar(categoria)}</option>`
            ).join("")}
        `;

        filtroCategoria.value = categorias.includes(valorAtual) ? valorAtual : "";
    }

    // Apresentar e filtrar os prestadores
    function apresentarRegistos() {

        const registos = obterRegistos();

        carregarOpcoesLocalizacao(registos);
        carregarOpcoesCategoria(registos);

        const termo = normalizarTexto(pesquisa.value);
        const local = filtroLocalizacao.value;
        const categoria = filtroCategoria.value;

        const filtrados = registos.filter(utilizador => {

            const nome = normalizarTexto(obterNome(utilizador));
            const descricao = normalizarTexto(obterDescricao(utilizador));
            const localizacao = obterLocalizacao(utilizador);
            const categorias = obterCategorias(utilizador);

            const correspondePesquisa =
                nome.includes(termo) ||
                descricao.includes(termo) ||
                normalizarTexto(localizacao).includes(termo) ||
                categorias.some(c => normalizarTexto(c).includes(termo));

            const correspondeLocal =
                !local || normalizarTexto(localizacao) === normalizarTexto(local);

            const correspondeCategoria =
                !categoria || categorias.some(c =>
                    normalizarTexto(c) === normalizarTexto(categoria)
                );

            return correspondePesquisa &&
                   correspondeLocal &&
                   correspondeCategoria;
        });

        contador.textContent = `${filtrados.length} resultado(s)`;

        if (filtrados.length === 0) {

            lista.innerHTML = `
                <div class="sem-resultados">
                    <i class="fa-solid ${config.icone}"></i>
                    <h3>${config.tituloVazio}</h3>
                    <p>${config.textoVazio}</p>
                </div>
            `;

            return;
        }

        lista.innerHTML = filtrados.map(obterCartao).join("");
    }

    pesquisa.addEventListener("input", apresentarRegistos);
    filtroLocalizacao.addEventListener("change", apresentarRegistos);
    filtroCategoria.addEventListener("change", apresentarRegistos);

    apresentarRegistos();

});
