
document.addEventListener("DOMContentLoaded", function () {

    // =========================================
    // ELEMENTOS DO FORMULÁRIO
    // =========================================

    const form = document.getElementById("formViatura");
    const campoImagem = document.getElementById("imagemViatura");
    const preview = document.getElementById("previewImagem");
    const mensagem = document.getElementById("mensagemViatura");

    // Se não estivermos na página de cadastro, não executar
    if (!form || !campoImagem || !preview || !mensagem) return;


    // =========================================
    // FUNÇÕES AUXILIARES
    // =========================================

    function obterDados(chave) {
        try {
            const dados = JSON.parse(localStorage.getItem(chave) || "[]");
            return Array.isArray(dados) ? dados : [];
        } catch (erro) {
            console.error("Erro ao ler " + chave + ":", erro);
            return [];
        }
    }


    function obterUtilizadorLogado() {
        try {
            return JSON.parse(
                localStorage.getItem("utilizadorLogado") || "{}"
            );
        } catch (erro) {
            console.error("Erro ao ler utilizador autenticado:", erro);
            return {};
        }
    }


    function mostrarMensagem(texto, sucesso = false) {
        mensagem.textContent = texto;
        mensagem.style.color = sucesso ? "#008f45" : "#dc2626";
    }


    function limparPreview() {
        preview.replaceChildren();

        const icone = document.createElement("i");
        icone.className = "fa-solid fa-car";

        const texto = document.createElement("p");
        texto.textContent = "Pré-visualização da fotografia";

        preview.append(icone, texto);
    }


    // =========================================
    // IDENTIFICAR EMPRESA RENT A CAR
    // =========================================

    function obterEmpresa() {

        const utilizador = obterUtilizadorLogado();

        if (!utilizador.email) {
            mostrarMensagem(
                "Precisas de iniciar sessão para adicionar uma viatura."
            );
            return null;
        }

        const tipo = String(utilizador.tipo || "").toLowerCase();

        if (tipo && tipo !== "rentacar") {
            mostrarMensagem(
                "Esta funcionalidade está disponível apenas para empresas Rent a Car."
            );
            return null;
        }

        const utilizadores = obterDados("utilizadores");

        const empresaRegistada = utilizadores.find(function (item) {
            return (
                item &&
                String(item.email || "").toLowerCase().trim() ===
                String(utilizador.email).toLowerCase().trim()
            );
        }) || {};

        return {
            email: utilizador.email,
            nome:
                utilizador.nomeEmpresa ||
                empresaRegistada.nomeEmpresa ||
                utilizador.nome ||
                empresaRegistada.nome ||
                "Empresa Rent a Car",

            nuit:
                utilizador.nuit ||
                empresaRegistada.nuit ||
                "",

            localizacao:
                utilizador.localizacao ||
                empresaRegistada.localizacao ||
                ""
        };
    }


    // =========================================
    // PRÉ-VISUALIZAÇÃO DA FOTOGRAFIA
    // =========================================

    let imagemSelecionada = "";

    campoImagem.addEventListener("change", function () {

        imagemSelecionada = "";
        limparPreview();
        mostrarMensagem("");

        const ficheiro = campoImagem.files[0];

        if (!ficheiro) return;

        if (!ficheiro.type.startsWith("image/")) {
            mostrarMensagem("Selecciona um ficheiro de imagem válido.");
            campoImagem.value = "";
            return;
        }

        if (ficheiro.size > 2 * 1024 * 1024) {
            mostrarMensagem(
                "A fotografia deve ter no máximo 2 MB."
            );

            campoImagem.value = "";
            return;
        }

        const leitor = new FileReader();

        leitor.onload = function () {

            imagemSelecionada = leitor.result;

            const imagem = document.createElement("img");
            imagem.src = imagemSelecionada;
            imagem.alt = "Fotografia da viatura seleccionada";

            preview.replaceChildren(imagem);

            console.log("Fotografia carregada com sucesso.");
        };

        leitor.onerror = function () {
            mostrarMensagem(
                "Não foi possível carregar a fotografia."
            );
            imagemSelecionada = "";
        };

        leitor.readAsDataURL(ficheiro);
    });


    // =========================================
    // CADASTRAR VIATURA
    // =========================================

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        mostrarMensagem("");

        // Identificar a empresa autenticada
        const empresa = obterEmpresa();

        if (!empresa) return;


        // Recolher os dados do formulário
        const marca = document
            .getElementById("marcaViatura")
            .value.trim();

        const modelo = document
            .getElementById("modeloViatura")
            .value.trim();

        const ano = Number(
            document.getElementById("anoViatura").value
        );

        const matricula = document
            .getElementById("matriculaViatura")
            .value.trim().toUpperCase();

        const tipo = document
            .getElementById("tipoViatura").value;

        const lugares = Number(
            document.getElementById("lugaresViatura").value
        );

        const transmissao = document
            .getElementById("transmissaoViatura").value;

        const combustivel = document
            .getElementById("combustivelViatura").value;

        const arCondicionado = document
            .getElementById("arCondicionado").value;

        const preco = Number(
            document.getElementById("precoViatura").value
        );

        const localizacao = document
            .getElementById("localizacaoViatura")
            .value.trim();

        const descricao = document
            .getElementById("descricaoViatura")
            .value.trim();


        // =====================================
        // VALIDAR DADOS
        // =====================================

        if (
            !marca ||
            !modelo ||
            !matricula ||
            !tipo ||
            !transmissao ||
            !combustivel ||
            !arCondicionado ||
            !localizacao ||
            !descricao ||
            !imagemSelecionada
        ) {
            mostrarMensagem(
                "Preenche todos os campos e selecciona uma fotografia."
            );
            return;
        }

        if (!Number.isInteger(ano) || ano < 1980 || ano > 2035) {
            mostrarMensagem("Introduz um ano de fabrico válido.");
            return;
        }

        if (!Number.isInteger(lugares) || lugares < 1 || lugares > 50) {
            mostrarMensagem("Introduz um número de lugares válido.");
            return;
        }

        if (!Number.isFinite(preco) || preco <= 0) {
            mostrarMensagem("Introduz um preço diário válido.");
            return;
        }


        // =====================================
        // VERIFICAR MATRÍCULA REPETIDA
        // =====================================

        const viaturas = obterDados("viaturas");

        const matriculaExistente = viaturas.some(function (viatura) {

            return (
                String(viatura.matricula || "").toUpperCase() === matricula &&
                String(viatura.emailEmpresa || "").toLowerCase() ===
                String(empresa.email).toLowerCase()
            );

        });

        if (matriculaExistente) {
            mostrarMensagem(
                "Esta matrícula já está registada na tua empresa."
            );
            return;
        }


        // =====================================
        // CRIAR OBJECTO DA VIATURA
        // =====================================

        const novaViatura = {

            id: Date.now(),

            // Empresa proprietária
            emailEmpresa: empresa.email,
            nomeEmpresa: empresa.nome,
            nuitEmpresa: empresa.nuit,

            // Identificação
            marca: marca,
            modelo: modelo,
            ano: ano,
            matricula: matricula,
            tipo: tipo,
            lugares: lugares,

            // Características
            transmissao: transmissao,
            combustivel: combustivel,
            arCondicionado: arCondicionado,

            // Aluguer
            preco: preco,
            localizacao: localizacao,
            descricao: descricao,

            // Fotografia
            imagem: imagemSelecionada,

            // Estado e data
            estado: "Disponível",
            dataCadastro: new Date().toLocaleDateString("pt-PT"),

            // Estatísticas iniciais
            totalReservas: 0,
            totalAvaliacoes: 0,
            mediaAvaliacoes: 0
        };


        // =====================================
        // GUARDAR NO LOCALSTORAGE
        // =====================================

        try {

            viaturas.push(novaViatura);

            localStorage.setItem(
                "viaturas",
                JSON.stringify(viaturas)
            );

            console.log(
                "Viatura cadastrada:",
                novaViatura
            );

            // Limpar formulário
            form.reset();

            imagemSelecionada = "";
            limparPreview();

            mostrarMensagem(
                "Viatura publicada com sucesso!",
                true
            );

        } catch (erro) {

            console.error("Erro ao guardar viatura:", erro);

            mostrarMensagem(
                "Não foi possível guardar a viatura. Verifica o espaço disponível no armazenamento do navegador."
            );

        }

    });

});
