const formulario = document.getElementById("formulario");
const lista = document.getElementById("listaDasTarefas")

let listaDeTarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

function salvarTarefas() {
    localStorage.setItem("tarefas", JSON.stringify(listaDeTarefas));
};

function atualizarTarefas(tarefa) {
    const linha = document.createElement("li");
    linha.classList = "linha";

    const textoTarefa = document.createElement("span");
    textoTarefa.textContent = tarefa.texto;

    const botaoExcluir = document.createElement("button");
    botaoExcluir.textContent = "Excluir Tarefa";
    botaoExcluir.classList = "botaoExcluir";

    const botaoEditar = document.createElement("button");
    botaoEditar.textContent = "Editar Tarefa";
    botaoEditar.classList = "botaoEditar";

    const textoStatus = document.createElement("span");
    textoStatus.textContent = `Status: ${tarefa.status}`;
    textoStatus.style.color = tarefa.status === "Pendente" ? "red" : "green";
    textoStatus.classList = "status";

    const botaoStatus = document.createElement("button");
    botaoStatus.textContent = tarefa.status === "Pendente" ? "❌" : "✅";
    botaoStatus.classList = "botaoStatus";

    botaoStatus.addEventListener("click", () => {
        if (tarefa.status === "Pendente") {
            botaoStatus.textContent = "✅";
            tarefa.status = "Concluída";
            textoStatus.style.color = "green"; 
        } else {
            botaoStatus.textContent = "❌";
            tarefa.status = "Pendente";
            textoStatus.style.color = "red";
        }

        textoStatus.textContent = `Status: ${tarefa.status}`;
        salvarTarefas();
    });

    botaoExcluir.addEventListener("click", () => {
        lista.removeChild(linha);
        listaDeTarefas = listaDeTarefas.filter((cadaTarefa) => cadaTarefa !== tarefa);
        salvarTarefas(); 
    });

    botaoEditar.addEventListener("click", () => {
        const tarefaEditada = prompt("Digite a alteração que deseja realizar: ", tarefa.texto);

        if (tarefaEditada) {
            textoTarefa.textContent = tarefaEditada;
            tarefa.texto = tarefaEditada;
            salvarTarefas()
        }
    });

    linha.append(textoTarefa, botaoExcluir, botaoEditar, textoStatus, botaoStatus);
    lista.appendChild(linha);
};

listaDeTarefas.forEach(atualizarTarefas);

formulario.addEventListener("submit", (event) => {
    event.preventDefault();

    const valorTarefa = formulario["tarefa"].value.trim();
    if (!valorTarefa) {
        alert("Você precisa adicionar pelo menos uma tarefa.");
        return;   
    }

    const novaTarefa = {
        texto: valorTarefa,
        status: "Pendente"
    };

    listaDeTarefas.push(novaTarefa);
    atualizarTarefas(novaTarefa);
    salvarTarefas();

    formulario.reset();
});

