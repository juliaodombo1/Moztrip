
document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("modalQuarto");
    const form = document.getElementById("formQuarto");
    const campoFotos = document.getElementById("fotografiasQuarto");
    const preview = document.getElementById("previewQuarto");
    const mensagem = document.getElementById("mensagemQuarto");
    const listaQuartos = document.querySelector(".experiencias-section");
    const botaoFechar = document.getElementById("fecharModalQuarto");
    const botaoCancelar = document.getElementById("cancelarQuarto");

    if (!modal || !form) return;

    let fotosConvertidas = [];

    function lerQuartos() {
        try {
            return JSON.parse(localStorage.getItem("quartosHotel") || "[]");
        } catch (erro) {
            console.error("Erro ao ler quartos:", erro);
            return [];
        }
    }

    function guardarQuartos(quartos) {
        localStorage.setItem("quartosHotel", JSON.stringify(quartos));
    }

    function abrirModal() {
        mensagem.textContent = "";
        modal.classList.add("aberto");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-aberto");
        document.getElementById("nomeQuarto").focus();
    }

    function fecharModal() {
        modal.classList.remove("aberto");
        modal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("modal-aberto");
    }

    document.querySelectorAll("[data-abrir-quarto]").forEach(botao => {
        botao.addEventListener("click", abrirModal);
    });

    botaoFechar.addEventListener("click", fecharModal);
    botaoCancelar.addEventListener("click", fecharModal);

    modal.addEventListener("click", event => {
        if (event.target === modal) fecharModal();
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && modal.classList.contains("aberto")) {
            fecharModal();
        }
    });

    // Reduz as fotografias antes de as guardar.
    // Isto ajuda a evitar que o localStorage fique cheio.
    function comprimirImagem(ficheiro) {
        return new Promise((resolve, reject) => {
            const leitor = new FileReader();

            leitor.onerror = () => reject(new Error("Não foi possível ler uma fotografia."));

            leitor.onload = () => {
                const imagem = new Image();

                imagem.onerror = () => reject(new Error("Uma fotografia é inválida."));

                imagem.onload = () => {
                    const limite = 1200;
                    const escala = Math.min(
                        1,
                        limite / Math.max(imagem.width, imagem.height)
                    );

                    const canvas = document.createElement("canvas");
                    canvas.width = Math.round(imagem.width * escala);
                    canvas.height = Math.round(imagem.height * escala);

                    const contexto = canvas.getContext("2d");
                    contexto.drawImage(imagem, 0, 0, canvas.width, canvas.height);

                    resolve(canvas.toDataURL("image/jpeg", 0.72));
                };

                imagem.src = leitor.result;
            };

            leitor.readAsDataURL(ficheiro);
        });
    }

    campoFotos.addEventListener("change", async () => {
        fotosConvertidas = [];
        preview.replaceChildren();
        mensagem.textContent = "";

        const ficheiros = Array.from(campoFotos.files);

        if (ficheiros.length > 5) {
            mensagem.textContent = "Selecciona no máximo 5 fotografias.";
            campoFotos.value = "";
            return;
        }

        if (ficheiros.some(f => !f.type.startsWith("image/"))) {
            mensagem.textContent = "Todos os ficheiros devem ser imagens.";
            campoFotos.value = "";
            return;
        }

        if (ficheiros.some(f => f.size > 2 * 1024 * 1024)) {
            mensagem.textContent = "Cada fotografia deve ter no máximo 2 MB.";
            campoFotos.value = "";
            return;
        }

        if (ficheiros.length === 0) return;

        mensagem.textContent = "A preparar fotografias...";

        try {
            fotosConvertidas = await Promise.all(
                ficheiros.map(comprimirImagem)
            );

            fotosConvertidas.forEach(src => {
                const img = document.createElement("img");
                img.src = src;
                img.alt = "Pré-visualização do quarto";
                preview.appendChild(img);
            });

            mensagem.textContent =
                `${fotosConvertidas.length} fotografia(s) preparada(s).`;
        } catch (erro) {
            fotosConvertidas = [];
            mensagem.textContent = erro.message;
        }
    });

    function obterUtilizador() {
        try {
            return JSON.parse(localStorage.getItem("utilizadorLogado") || "{}");
        } catch {
            return {};
        }
    }

    function escapar(texto) {
        return String(texto ?? "").replace(/[&<>"']/g, caracter => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[caracter]);
    }

    function mostrarQuartos() {
        const quartos = lerQuartos();
        const container = document.getElementById("listaMeusQuartos");
        const contador = document.getElementById("contadorQuartos");

        if (contador) contador.textContent = quartos.length;
        if (!container) return;

        container.replaceChildren();

        if (quartos.length === 0) {
            container.innerHTML = `
                <div class="experiencias-vazio">
                    <div class="vazio-icon">
                        <i class="fa-solid fa-bed"></i>
                    </div>
                    <h3>Ainda não adicionou quartos</h3>
                    <p>Adicione o primeiro quarto do seu hotel.</p>
                    <button class="btn-publicar" type="button" data-abrir-quarto>
                        <i class="fa-solid fa-plus"></i> Adicionar quarto
                    </button>
                </div>
            `;

            container.querySelector("[data-abrir-quarto]")
                .addEventListener("click", abrirModal);

            return;
        }

        quartos.slice().reverse().forEach(quarto => {
            const card = document.createElement("article");
            card.className = "quarto-card";

            const imagem = document.createElement("img");
            imagem.className = "quarto-card-imagem";
            imagem.src = quarto.fotografias?.[0] || "";
            imagem.alt = quarto.nome;
            imagem.loading = "lazy";

            const conteudo = document.createElement("div");
            conteudo.className = "quarto-card-conteudo";

            const titulo = document.createElement("h3");
            titulo.textContent = quarto.nome;

            const tipo = document.createElement("p");
            tipo.textContent = `${quarto.tipo} · ${quarto.capacidade} hóspede(s)`;

            const preco = document.createElement("strong");
            preco.textContent = `${Number(quarto.preco).toLocaleString("pt-PT")} MZN / noite`;

            const descricao = document.createElement("p");
            descricao.textContent = quarto.descricao;

            const comodidades = document.createElement("p");
            comodidades.textContent = quarto.comodidades.join(" · ") || "Sem comodidades indicadas";

            const apagar = document.createElement("button");
            apagar.type = "button";
            apagar.className = "btn-apagar-quarto";
            apagar.textContent = "Eliminar";

            apagar.addEventListener("click", () => {
                if (!confirm(`Queres eliminar o quarto "${quarto.nome}"?`)) return;

                guardarQuartos(
                    lerQuartos().filter(item => item.id !== quarto.id)
                );
                mostrarQuartos();
            });

            conteudo.append(titulo, tipo, preco, descricao, comodidades, apagar);
            card.append(imagem, conteudo);
            container.appendChild(card);
        });
    }

    form.addEventListener("submit", event => {
        event.preventDefault();
        mensagem.textContent = "";

        if (fotosConvertidas.length === 0) {
            mensagem.textContent = "Selecciona pelo menos uma fotografia válida.";
            return;
        }

        const utilizador = obterUtilizador();
        const dados = new FormData(form);

        const quarto = {
            id: Date.now(),
            hotelId: utilizador.email || utilizador.id || utilizador.nome || "hotel-demo",
            nome: dados.get("nome").trim(),
            tipo: dados.get("tipo"),
            quantidade: Number(dados.get("quantidade")),
            capacidade: Number(dados.get("capacidade")),
            cama: dados.get("cama"),
            preco: Number(dados.get("preco")),
            casaBanho: dados.get("casaBanho"),
            pequenoAlmoco: dados.get("pequenoAlmoco"),
            descricao: dados.get("descricao").trim(),
            comodidades: dados.getAll("comodidades"),
            fotografias: fotosConvertidas,
            regras: dados.get("regras").trim(),
            dataCriacao: new Date().toISOString()
        };

        try {
            const quartos = lerQuartos();
            quartos.push(quarto);
            guardarQuartos(quartos);

            form.reset();
            fotosConvertidas = [];
            preview.replaceChildren();
            fecharModal();
            mostrarQuartos();

            alert("Quarto cadastrado com sucesso!");
        } catch (erro) {
            console.error("Erro ao guardar quarto:", erro);
            mensagem.textContent =
                "Não foi possível guardar os dados. Tenta reduzir o número ou o tamanho das fotografias.";
        }
    });

    mostrarQuartos();
});
