
document.addEventListener("DOMContentLoaded", function () {

    // ==============================
    // ELEMENTOS
    // ==============================

    const openRegister =
        document.getElementById("openRegister");

    const registarModal =
        document.getElementById("registarModal");

    const closeRegister =
        document.getElementById("CloseRegister");

    const tipoUsuario =
        document.getElementById("tipoUsuario");

    const camposCadastro =
        document.getElementById("camposCadastro");

    const cadastroForm =
        document.getElementById("cadastroForm");


    // ==============================
    // ABRIR MODAL
    // ==============================

    openRegister.addEventListener("click", function (event) {

        event.preventDefault();

        registarModal.classList.add("active");

        document.body.classList.add("modal-aberto");

    });


    // ==============================
    // FECHAR MODAL
    // ==============================

    closeRegister.addEventListener("click", function () {

        registarModal.classList.remove("active");

        document.body.classList.remove("modal-aberto");

    });


    // Fechar clicando fora do formulário

    registarModal.addEventListener("click", function (event) {

        if (event.target === registarModal) {

            registarModal.classList.remove("active");

            document.body.classList.remove("modal-aberto");

        }

    });


    // ==============================
    // CAMPOS ESPECÍFICOS
    // ==============================

    tipoUsuario.addEventListener("change", function () {

        const tipo = this.value;

        camposCadastro.innerHTML = "";


        // ==========================
        // TURISTA
        // ==========================

        if (tipo === "turista") {

            camposCadastro.innerHTML = `

                <div class="form-group">

                    <label for="nome">
                        Nome completo
                    </label>

                    <div class="input-icon">

                        <i class="fa-solid fa-user"></i>

                        <input
                            type="text"
                            id="nome"
                            name="nome"
                            placeholder="Digite o seu nome completo"
                            required
                        >

                    </div>

                </div>

            `;

        }


        // ==========================
        // GUIA TURÍSTICO
        // ==========================

       
else if (tipo === "guia") {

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

    const categorias = [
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

    const idiomas = [
        "Português",
        "Inglês",
        "Francês",
        "Espanhol",
        "Alemão",
        "Italiano",
        "Chinês",
        "Changana",
        "Emakhuwa",
        "Cisena",
        "Xichope",
        "Outros"
    ];

    camposCadastro.innerHTML = `

        <h3 class="cadastro-subtitulo">
            <i class="fa-solid fa-user"></i>
            Dados profissionais
        </h3>

        <div class="form-group">
            <label for="nome">Nome completo</label>
            <div class="input-icon">
                <i class="fa-solid fa-user"></i>
                <input type="text" id="nome" name="nome"
                    placeholder="Digite o seu nome completo" required>
            </div>
        </div>

        <div class="form-group">
            <label for="numeroGuia">Número de identificação profissional</label>
            <div class="input-icon">
                <i class="fa-solid fa-id-card"></i>
                <input type="text" id="numeroGuia" name="numeroGuia"
                    placeholder="Número de identificação ou licença">
            </div>
        </div>

        <div class="form-group">
            <label for="fotografiaGuia">Fotografia de perfil</label>
            <input type="file" id="fotografiaGuia"
                name="fotografiaGuia" accept="image/*">
            <small>Escolha uma fotografia nítida. Máximo de 2 MB.</small>
        </div>

        <div class="form-group">
            <label for="provincia">Província onde trabalha</label>
            <div class="input-icon">
                <i class="fa-solid fa-map-location-dot"></i>
                <select id="provincia" name="provincia" required>
                    <option value="">Seleccione a província</option>
                    ${provincias.map(p =>
                        `<option value="${p}">${p}</option>`
                    ).join("")}
                </select>
            </div>
        </div>

        <div class="form-group">
            <label for="cidade">Cidade ou distrito</label>
            <div class="input-icon">
                <i class="fa-solid fa-location-dot"></i>
                <input type="text" id="cidade" name="cidade"
                    placeholder="Ex.: Vilankulo" required>
            </div>
        </div>

        <div class="form-group">
            <label for="biografia">Apresentação profissional</label>
            <textarea id="biografia" name="biografia"
                rows="4"
                placeholder="Fale sobre si, a sua experiência e os serviços que oferece..."
                required></textarea>
        </div>

        <div class="form-group">
            <label for="experienciaAnos">Anos de experiência</label>
            <div class="input-icon">
                <i class="fa-solid fa-calendar-check"></i>
                <input type="number" id="experienciaAnos"
                    name="experienciaAnos" min="0" max="60"
                    placeholder="Ex.: 5" required>
            </div>
        </div>

        <h3 class="cadastro-subtitulo">
            <i class="fa-solid fa-compass"></i>
            Especialidades turísticas
        </h3>

        <div class="form-group">
            <label>Seleccione as categorias em que trabalha</label>

            <div class="opcoes-multiplas">
                ${categorias.map((categoria, i) => `
                    <label class="opcao-checkbox">
                        <input type="checkbox"
                            name="categoriasGuia"
                            value="${categoria}">
                        <span>${categoria}</span>
                    </label>
                `).join("")}
            </div>
        </div>

        <h3 class="cadastro-subtitulo">
            <i class="fa-solid fa-language"></i>
            Idiomas
        </h3>

        <div class="form-group">
            <label>Seleccione os idiomas que domina</label>

            <div class="opcoes-multiplas">
                ${idiomas.map(idioma => `
                    <label class="opcao-checkbox">
                        <input type="checkbox"
                            name="idiomasGuia"
                            value="${idioma}">
                        <span>${idioma}</span>
                    </label>
                `).join("")}
            </div>
        </div>

        <h3 class="cadastro-subtitulo">
            <i class="fa-solid fa-briefcase"></i>
            Serviços e experiência
        </h3>

        <div class="form-group">
            <label for="formacaoCertificacoes">
                Formação e certificações
            </label>
            <textarea id="formacaoCertificacoes"
                name="formacaoCertificacoes"
                rows="3"
                placeholder="Indique a sua formação, cursos ou certificações (opcional)"></textarea>
        </div>

        <div class="form-group">
            <label for="destinos">Destinos onde trabalha</label>
            <textarea id="destinos" name="destinos"
                rows="3"
                placeholder="Ex.: Praia do Tofo, Parque Nacional do Limpopo..."
                required></textarea>
        </div>

        <div class="form-group">
            <label for="modeloPreco">Tipo de tarifa</label>
            <select id="modeloPreco" name="modeloPreco">
                <option value="">Seleccione (opcional)</option>
                <option value="Por pessoa">Por pessoa</option>
                <option value="Por grupo">Por grupo</option>
                <option value="Por dia">Por dia</option>
                <option value="A combinar">A combinar</option>
            </select>
        </div>

        <div class="form-group">
            <label for="preco">Preço indicativo (MZN)</label>
            <div class="input-icon">
                <i class="fa-solid fa-money-bill-wave"></i>
                <input type="number" id="preco" name="preco"
                    min="0" placeholder="Ex.: 1500">
            </div>
        </div>

    `;
}

        // ==========================
        // RENT-A-CAR
        // ==========================

        else if (tipo === "rentacar") {

            camposCadastro.innerHTML = `

                <div class="form-group">

                    <label for="nomeEmpresa">
                        Nome da empresa
                    </label>

                    <div class="input-icon">

                        <i class="fa-solid fa-building"></i>

                        <input
                            type="text"
                            id="nomeEmpresa"
                            name="nomeEmpresa"
                            placeholder="Nome da Rent-a-Car"
                            required
                        >

                    </div>

                </div>


                <div class="form-group">

                    <label for="nuit">
                        NUIT
                    </label>

                    <div class="input-icon">

                        <i class="fa-solid fa-file-invoice"></i>

                        <input
                            type="text"
                            id="nuit"
                            name="nuit"
                            placeholder="NUIT da empresa"
                            required
                        >

                    </div>

                </div>


                <div class="form-group">

                    <label for="localizacao">
                        Localização
                    </label>

                    <div class="input-icon">

                        <i class="fa-solid fa-location-dot"></i>

                        <input
                            type="text"
                            id="localizacao"
                            name="localizacao"
                            placeholder="Cidade ou endereço"
                            required
                        >

                    </div>

                </div>

            `;

        }


        // ==========================
        // HOTEL
        // ==========================

        else if (tipo === "hotel") {

            camposCadastro.innerHTML = `

                <div class="form-group">

                    <label for="nomeHotel">
                        Nome do Hotel
                    </label>

                    <div class="input-icon">

                        <i class="fa-solid fa-hotel"></i>

                        <input
                            type="text"
                            id="nomeHotel"
                            name="nomeHotel"
                            placeholder="Nome do hotel"
                            required
                        >

                    </div>

                </div>


                <div class="form-group">

                    <label for="nuit">
                        NUIT
                    </label>

                    <div class="input-icon">

                        <i class="fa-solid fa-file-invoice"></i>

                        <input
                            type="text"
                            id="nuit"
                            name="nuit"
                            placeholder="NUIT"
                            required
                        >

                    </div>

                </div>


                <div class="form-group">

                    <label for="localizacao">
                        Localização
                    </label>

                    <div class="input-icon">

                        <i class="fa-solid fa-location-dot"></i>

                        <input
                            type="text"
                            id="localizacao"
                            name="localizacao"
                            placeholder="Cidade ou endereço"
                            required
                        >

                    </div>

                </div>

            `;

        }


        // ==========================
        // INSTÂNCIA TURÍSTICA
        // ==========================

        else if (tipo === "instancia") {

            camposCadastro.innerHTML = `

                <div class="form-group">

                    <label for="nomeInstancia">
                        Nome da Instância Turística
                    </label>

                    <div class="input-icon">

                        <i class="fa-solid fa-umbrella-beach"></i>

                        <input
                            type="text"
                            id="nomeInstancia"
                            name="nomeInstancia"
                            placeholder="Nome do estabelecimento"
                            required
                        >

                    </div>

                </div>


                <div class="form-group">

                    <label for="nuit">
                        NUIT
                    </label>

                    <div class="input-icon">

                        <i class="fa-solid fa-file-invoice"></i>

                        <input
                            type="text"
                            id="nuit"
                            name="nuit"
                            placeholder="NUIT"
                            required
                        >

                    </div>

                </div>


                <div class="form-group">

                    <label for="localizacao">
                        Localização
                    </label>

                    <div class="input-icon">

                        <i class="fa-solid fa-location-dot"></i>

                        <input
                            type="text"
                            id="localizacao"
                            name="localizacao"
                            placeholder="Cidade ou endereço"
                            required
                        >

                    </div>

                </div>

            `;

        }


        // ==========================
        // AGÊNCIA DE VIAGENS
        // ==========================

        else if (tipo === "agencia") {

            camposCadastro.innerHTML = `

                <div class="form-group">

                    <label for="nomeAgencia">
                        Nome da Agência
                    </label>

                    <div class="input-icon">

                        <i class="fa-solid fa-plane"></i>

                        <input
                            type="text"
                            id="nomeAgencia"
                            name="nomeAgencia"
                            placeholder="Nome da agência"
                            required
                        >

                    </div>

                </div>


                <div class="form-group">

                    <label for="nuit">
                        NUIT
                    </label>

                    <div class="input-icon">

                        <i class="fa-solid fa-file-invoice"></i>

                        <input
                            type="text"
                            id="nuit"
                            name="nuit"
                            placeholder="NUIT"
                            required
                        >

                    </div>

                </div>


                <div class="form-group">

                    <label for="localizacao">
                        Localização
                    </label>

                    <div class="input-icon">

                        <i class="fa-solid fa-location-dot"></i>

                        <input
                            type="text"
                            id="localizacao"
                            name="localizacao"
                            placeholder="Cidade ou endereço"
                            required
                        >

                    </div>

                </div>

            `;

        }


        // ==========================
        // RESTAURANTE
        // ==========================

        else if (tipo === "restaurante") {

            camposCadastro.innerHTML = `

                <div class="form-group">

                    <label for="nomeRestaurante">
                        Nome do Restaurante
                    </label>

                    <div class="input-icon">

                        <i class="fa-solid fa-utensils"></i>

                        <input
                            type="text"
                            id="nomeRestaurante"
                            name="nomeRestaurante"
                            placeholder="Nome do restaurante"
                            required
                        >

                    </div>

                </div>


                <div class="form-group">

                    <label for="localizacao">
                        Localização
                    </label>

                    <div class="input-icon">

                        <i class="fa-solid fa-location-dot"></i>

                        <input
                            type="text"
                            id="localizacao"
                            name="localizacao"
                            placeholder="Cidade ou endereço"
                            required
                        >

                    </div>

                </div>

            `;

        }


        // ==========================
        // EXPERIÊNCIAS
        // ==========================

        else if (tipo === "experiencia") {

            camposCadastro.innerHTML = `

                <div class="form-group">

                    <label for="nomeEmpresa">
                        Nome do negócio
                    </label>

                    <div class="input-icon">

                        <i class="fa-solid fa-star"></i>

                        <input
                            type="text"
                            id="nomeEmpresa"
                            name="nomeEmpresa"
                            placeholder="Nome da empresa ou actividade"
                            required
                        >

                    </div>

                </div>


                <div class="form-group">

                    <label for="localizacao">
                        Localização
                    </label>

                    <div class="input-icon">

                        <i class="fa-solid fa-location-dot"></i>

                        <input
                            type="text"
                            id="localizacao"
                            name="localizacao"
                            placeholder="Cidade ou endereço"
                            required
                        >

                    </div>

                </div>

            `;

        }


        // ==========================
        // OUTRO
        // ==========================

        else if (tipo === "outro") {

            camposCadastro.innerHTML = `

                <div class="form-group">

                    <label for="nome">
                        Nome / Nome da empresa
                    </label>

                    <div class="input-icon">

                        <i class="fa-solid fa-building"></i>

                        <input
                            type="text"
                            id="nome"
                            name="nome"
                            placeholder="Digite o nome"
                            required
                        >

                    </div>

                </div>


                <div class="form-group">

                    <label for="descricao">
                        Tipo de actividade
                    </label>

                    <div class="input-icon">

                        <i class="fa-solid fa-briefcase"></i>

                        <input
                            type="text"
                            id="descricao"
                            name="descricao"
                            placeholder="Descreva a actividade"
                            required
                        >

                    </div>

                </div>

            `;

        }

    });

  });

    // Cadastro

function converterImagem(file) {
    return new Promise((resolve, reject) => {

        if (!file) {
            resolve("");
            return;
        }

        if (!file.type.startsWith("image/")) {
            reject(new Error("Seleccione um ficheiro de imagem válido."));
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            reject(new Error("A fotografia não pode ultrapassar 2 MB."));
            return;
        }

        const leitor = new FileReader();

        leitor.onload = function () {

            const imagem = new Image();

            imagem.onload = function () {

                const canvas = document.createElement("canvas");

                const tamanhoMaximo = 600;

                let largura = imagem.width;
                let altura = imagem.height;

                if (largura > altura && largura > tamanhoMaximo) {
                    altura *= tamanhoMaximo / largura;
                    largura = tamanhoMaximo;
                } else if (altura > tamanhoMaximo) {
                    largura *= tamanhoMaximo / altura;
                    altura = tamanhoMaximo;
                }

                canvas.width = largura;
                canvas.height = altura;

                const contexto = canvas.getContext("2d");

                contexto.drawImage(imagem, 0, 0, largura, altura);

                resolve(canvas.toDataURL("image/jpeg", 0.75));
            };

            imagem.onerror = () => reject(
                new Error("Não foi possível processar a fotografia.")
            );

            imagem.src = leitor.result;
        };

        leitor.onerror = () => reject(
            new Error("Erro ao carregar a fotografia.")
        );

        leitor.readAsDataURL(file);
    });
}


// Cadastro
cadastroForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const tipo = tipoUsuario.value;

    const email = document.getElementById("email").value.trim();
    const telefone = document.getElementById("telefone").value.trim();
    const senha = document.getElementById("senha").value;
    const confirmarSenha = document.getElementById("confirmarSenha").value;

    if (senha !== confirmarSenha) {
        alert("As senhas não coincidem.");
        return;
    }

    let utilizadores = [];

    try {
        utilizadores = JSON.parse(
            localStorage.getItem("utilizadores") || "[]"
        );

        if (!Array.isArray(utilizadores)) {
            utilizadores = [];
        }

    } catch (erro) {
        alert("Não foi possível consultar os utilizadores registados.");
        return;
    }

    const utilizadoresExiste = utilizadores.find(
        u => String(u.email).toLowerCase() === email.toLowerCase()
    );

    if (utilizadoresExiste) {
        alert("Este email já está registado.");
        return;
    }

    // Identificar o nome do utilizador
    let nome = "";

    if (document.getElementById("nome")) {
        nome = document.getElementById("nome").value.trim();
    }
    else if (document.getElementById("nomeEmpresa")) {
        nome = document.getElementById("nomeEmpresa").value.trim();
    }
    else if (document.getElementById("nomeHotel")) {
        nome = document.getElementById("nomeHotel").value.trim();
    }
    else if (document.getElementById("nomeInstancia")) {
        nome = document.getElementById("nomeInstancia").value.trim();
    }
    else if (document.getElementById("nomeAgencia")) {
        nome = document.getElementById("nomeAgencia").value.trim();
    }
    else if (document.getElementById("nomeRestaurante")) {
        nome = document.getElementById("nomeRestaurante").value.trim();
    }

    const provincia =
        document.getElementById("provincia")?.value.trim() || "";

    const localizacao = provincia ||
        document.getElementById("localizacao")?.value.trim() || "";

    const numeroGuia =
        document.getElementById("numeroGuia")?.value.trim() || "";

    const nuit =
        document.getElementById("nuit")?.value.trim() || "";

    // Objecto base para todos os utilizadores
    const novoUtilizador = {
        nome: nome,
        tipo: tipo,
        email: email,
        telefone: telefone,
        localizacao: localizacao,
        numeroGuia: numeroGuia,
        nuit: nuit,
        senha: senha
    };

    // Dados específicos do guia turístico
    if (tipo === "guia") {

        const categorias = [
            ...document.querySelectorAll(
                'input[name="categoriasGuia"]:checked'
            )
        ].map(campo => campo.value);

        const idiomas = [
            ...document.querySelectorAll(
                'input[name="idiomasGuia"]:checked'
            )
        ].map(campo => campo.value);

        if (categorias.length === 0) {
            alert("Seleccione pelo menos uma categoria turística.");
            return;
        }

        if (idiomas.length === 0) {
            alert("Seleccione pelo menos um idioma.");
            return;
        }

        try {

            const ficheiroFotografia =
                document.getElementById("fotografiaGuia").files[0];

            const fotografia = await converterImagem(ficheiroFotografia);

            novoUtilizador.provincia = provincia;

            novoUtilizador.cidade =
                document.getElementById("cidade").value.trim();

            novoUtilizador.biografia =
                document.getElementById("biografia").value.trim();

            novoUtilizador.descricao = novoUtilizador.biografia;

            novoUtilizador.experienciaAnos =
                Number(document.getElementById("experienciaAnos").value);

            novoUtilizador.categoria = categorias;
            novoUtilizador.idiomas = idiomas;

            novoUtilizador.formacaoCertificacoes =
                document.getElementById("formacaoCertificacoes").value.trim();

            novoUtilizador.destinos =
                document.getElementById("destinos").value.trim();

            novoUtilizador.modeloPreco =
                document.getElementById("modeloPreco").value;

            novoUtilizador.preco =
                document.getElementById("preco").value;

            novoUtilizador.fotografia = fotografia;

        } catch (erro) {
            alert(erro.message);
            return;
        }
    }

    utilizadores.push(novoUtilizador);

    try {

        localStorage.setItem(
            "utilizadores",
            JSON.stringify(utilizadores)
        );

        alert("Conta criada com sucesso!");

        cadastroForm.reset();
        camposCadastro.innerHTML = "";

        registarModal.classList.remove("active");
        document.body.classList.remove("modal-aberto");

    } catch (erro) {

        alert(
            "Não foi possível guardar a conta. O armazenamento do navegador pode estar cheio. Experimente utilizar uma fotografia menor."
        );

        console.error("Erro ao guardar utilizador:", erro);
    }

});
