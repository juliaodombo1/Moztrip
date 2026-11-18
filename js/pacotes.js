
document.addEventListener("DOMContentLoaded", function () {

    const lista = document.getElementById("listaPacotes");
    const contador = document.getElementById("contadorPacotes");
    const semPacotes = document.getElementById("semPacotes");

    const pesquisa = document.getElementById("pesquisaPacote");
    const filtroDestino = document.getElementById("filtroDestino");
    const filtroCategoria = document.getElementById("filtroCategoria");
    const filtroDuracao = document.getElementById("filtroDuracao");
    const filtroPreco = document.getElementById("filtroPreco");

    // Verificar se os elementos necessários existem
    if (
        !lista || !contador || !semPacotes ||
        !pesquisa || !filtroDestino ||
        !filtroCategoria || !filtroDuracao || !filtroPreco
    ) {
        console.error("Erro: elementos da página de pacotes não encontrados.");
        return;
    }

    // Obter pacotes guardados no localStorage
    function obterPacotes() {
        try {
            const dados = JSON.parse(localStorage.getItem("pacotes") || "[]");
            return Array.isArray(dados) ? dados : [];
        } catch (erro) {
            console.error("Erro ao carregar pacotes:", erro);
            return [];
        }
    }

    // Criar elementos HTML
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

    // Criar cartão de cada pacote
    function criarCartaoPacote(pacote) {

        const cartao = criarElemento("article", "pacote-card");

        // Imagem
        const imagemContainer = criarElemento("div", "pacote-imagem");
        const imagem = document.createElement("img");

        imagem.src = pacote.imagem || "";
        imagem.alt = pacote.nome || "Pacote turístico";
        imagem.loading = "lazy";

        imagem.onerror = function () {
            imagem.src = "https://placehold.co/600x400?text=Pacote+Turistico";
        };

        const categoria = criarElemento(
            "span",
            "pacote-categoria",
            pacote.categoria || "Turismo"
        );

        imagemContainer.append(imagem, categoria);

        // Conteúdo
        const conteudo = criarElemento("div", "pacote-conteudo");

        const titulo = criarElemento(
            "h3",
            "",
            pacote.nome || "Pacote sem nome"
        );

        const empresa = criarElemento(
            "p",
            "pacote-empresa",
            pacote.nomeEmpresa || "Agência de Turismo"
        );

        // Características do pacote
        const caracteristicas = criarElemento(
            "div",
            "pacote-caracteristicas"
        );

        const itens = [
            ["fa-calendar-days", pacote.duracao || "Duração não indicada"],
            ["fa-users", pacote.tipo || "Pacote turístico"]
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

        // Localização
        const localizacao = criarElemento(
            "p",
            "pacote-localizacao"
        );

        const iconeLocal = document.createElement("i");
        iconeLocal.className = "fa-solid fa-location-dot";

        localizacao.append(
            iconeLocal,
            document.createTextNode(
                " " + (pacote.destino || pacote.localizacao || "Destino não indicado")
            )
        );

        // Preço
        const preco = criarElemento("p", "pacote-preco");

        preco.textContent =
            Number(pacote.preco || 0).toLocaleString("pt-PT") + " MT ";

        const pequeno = criarElemento("small", "", "/ pessoa");
        preco.appendChild(pequeno);

        // Botão para visualizar o pacote
        const link = document.createElement("a");

        link.className = "btn-ver-pacote";
        link.href = `perfil-pacote.html?id=${encodeURIComponent(pacote.id)}`;
        link.textContent = "Ver pacote";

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

    // Apresentar e filtrar pacotes
    function apresentarPacotes() {

        const todosPacotes = obterPacotes();

        const termo = pesquisa.value.trim().toLowerCase();
        const destino = filtroDestino.value.toLowerCase();
        const categoria = filtroCategoria.value.toLowerCase();
        const duracao = filtroDuracao.value;
        const precoMaximo = Number(filtroPreco.value);

        const pacotesFiltrados = todosPacotes.filter(function (pacote) {

            const textoPesquisa = [
                pacote.nome,
                pacote.destino,
                pacote.localizacao,
                pacote.nomeEmpresa,
                pacote.categoria
            ].join(" ").toLowerCase();

            const correspondePesquisa =
                textoPesquisa.includes(termo);

            const correspondeDestino =
                !destino ||
                String(pacote.destino || pacote.localizacao || "").toLowerCase() === destino;

            const correspondeCategoria =
                !categoria ||
                String(pacote.categoria || "").toLowerCase() === categoria;

            // Filtrar duração em dias
            const dias = Number(pacote.dias || pacote.duracao || 0);

            let correspondeDuracao = true;

            if (duracao === "1-2") {
                correspondeDuracao = dias >= 1 && dias <= 2;
            } else if (duracao === "3-5") {
                correspondeDuracao = dias >= 3 && dias <= 5;
            } else if (duracao === "6-10") {
                correspondeDuracao = dias >= 6 && dias <= 10;
            } else if (duracao === "11+") {
                correspondeDuracao = dias >= 11;
            }

            const correspondePreco =
                !precoMaximo ||
                Number(pacote.preco || 0) <= precoMaximo;

            const disponivel =
                String(pacote.estado || "Disponível").toLowerCase() === "disponível";

            return correspondePesquisa &&
                   correspondeDestino &&
                   correspondeCategoria &&
                   correspondeDuracao &&
                   correspondePreco &&
                   disponivel;
        });

        // Limpar lista anterior
        lista.replaceChildren();

        // Criar cartões
        pacotesFiltrados.forEach(function (pacote) {
            lista.appendChild(criarCartaoPacote(pacote));
        });

        // Actualizar contador
        contador.textContent =
            pacotesFiltrados.length +
            (pacotesFiltrados.length === 1
                ? " pacote encontrado"
                : " pacotes encontrados");

        // Mensagem quando não existem pacotes
        semPacotes.hidden = pacotesFiltrados.length !== 0;
    }

    // Eventos dos filtros
    pesquisa.addEventListener("input", apresentarPacotes);
    filtroDestino.addEventListener("change", apresentarPacotes);
    filtroCategoria.addEventListener("change", apresentarPacotes);
    filtroDuracao.addEventListener("change", apresentarPacotes);
    filtroPreco.addEventListener("change", apresentarPacotes);

    // Carregar pacotes ao abrir a página
    apresentarPacotes();

});
