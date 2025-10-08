let itens = []

function adicionarItem() {
    const inputItem = document.getElementById("inputItem")
    let item = inputItem.value.trim()

    const mensagem = document.getElementById("mensagem")

    if (item == "") {
        let mensagemErro = "Oops! Tente digitar o item que deseja colocar no Inventário"
        mensagem.textContent = mensagemErro
    } else {
        let mensagemSucesso = "Item adicionado ao Inventário"
        mensagem.textContent = mensagemSucesso
        itens.push(item)
        renderizarItens()
    }

    inputItem.value = ""
}

function renderizarItens() {
    const listaItens = document.getElementById("listaItens")
    listaItens.innerHTML = ""

    for (let i = 0; i < itens.length; i++){
        let novoItem = document.createElement("li")
        novoItem.textContent = itens[i]
        
         let botaoEditar = document.createElement("button")
        botaoEditar.className = "editar"
        botaoEditar.textContent = "Editar"
        botaoEditar.onclick = () => editarItem(i)

        let botaoRemover = document.createElement("button")
        botaoRemover.className = "remover"
        botaoRemover.textContent = "Remover"
        botaoRemover.onclick = () => removerItem(i)
        
        novoItem.appendChild(botaoEditar)
        novoItem.appendChild(botaoRemover)
        listaItens.appendChild(novoItem)
    }
}

function editarItem(i) {
    let itemEditado = prompt("Edição de Item")
    if (itemEditado.trim() !== "") {
        itens[i] = itemEditado
        renderizarItens()
    }
}

function removerItem(i) {
    itens.splice(i, 1)
    renderizarItens()
}

function limparInventario() {
    itens.length = 0
    renderizarItens()
    const mensagem = document.getElementById("mensagem")
    mensagem.textContent = "Tudo limpo por aqui!"
}