function adicionarTarefa() {

    //recebe valor do input
    const inputTarefa = document.getElementById("inputTarefa")
    let tarefa = inputTarefa.value.trim()

    const mensagem = document.getElementById("mensagem")

    // se o valor do input for vazio retorna uma mensagem de erro
    if (tarefa == "") {
        //mostre uma mensagem de erro
        let mensagemErro = "Por favor, digite uma tarefa para adiciona-la á lista!"
        mensagem.textContent = mensagemErro
    } else {
        //mensagem de tarefa adicionada com sucesso
        let mensagemSucesso = "Tarefa adicionada!"
        mensagem.textContent = mensagemSucesso

        //cria novo item, inserindo na lista
        const listaTarefas = document.getElementById("listaTarefas")
        let novaTarefa = document.createElement("li")
        novaTarefa.textContent = tarefa
        listaTarefas.appendChild(novaTarefa)
    }

    //limpa o input
    inputTarefa.value = ""
}