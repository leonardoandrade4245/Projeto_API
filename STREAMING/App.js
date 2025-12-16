//Import das bibliotecas para criação da API
const express = require('express')
const cors = require('cors')
const boryParser = require('body-parser')

//Import das controllers
const controllerFilme = require('./Controller/Filme/ControllerFilme.js')

// Criando o objeto app a ser utilizado na API
const app = express()

// request = chegada de dados da API
// response = saídas de dados da API
// next = permite que as próximas funções sejam lidas na mesma memória da aplicação
app.use((request, response, next)=> {
    //configurações de origem de requisição e de acesso da API
    response.header('Access-Control-Allow-Origin', '*') //permite que a API esteja aberta para todos os lugares
    response.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS') //permite que apenas esses methodos sejam requisitados

    app.use(cors())
    next()
})

// ENDPOINT

app.get('/v1/streaming/filme', cors(), async function(request, response){

    let dadosfilmes = await controllerFilme.listarFilmes()
        response.status(dadosfilmes.status_code)
        response.json(dadosfilmes)

})
app.listen(8080, function(){
    console.log('Servidor aguardando requisições ...')
})


// ENDPOINT II filtrar dados
app.get('/v1/streaming/filme/filtro', cors(), async function(request, response){

    let nomeFilme = request.query.nome
    let categoriaFilme = request.query.categoria
    let duracaoFilme = request.query.duracao

    let dadosFilmes = await controllerFilme.filtrarFilmes(
        nomeFilme,
        categoriaFilme,
        duracaoFilme
    )

    response.status(dadosFilmes.status_code)
    response.json(dadosFilmes)
})


//ENDPOINT III buscar por ID
app.get('/v1/streaming/filme/:id', cors(), async function(request, response){
    //recebe variavel via params
    let idfilme = request.params.id

    let dadosfilmes = await controllerFilme.buscarFilme(idfilme)
    response.status(dadosfilmes.status_code)
    response.json(dadosfilmes)

})
