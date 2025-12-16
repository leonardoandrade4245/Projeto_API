// Controller responsável pelo Crud

//Import do arquivo DAO
const filmeDAO = require('../../Model/DAO/filme.js')

const message = require('../../Modulo/Config.js')

//chamar a função do DAO para retornar os filmes
const listarFilmes = async function() {

    let filmeJson = {}

    let resultfilme = await filmeDAO.selectAllFilme()

    if(resultfilme)
        filmeJson.status = true
        filmeJson.status_code = 200
        filmeJson.books = resultfilme
        
        return filmeJson
}

//chamar a função do DAO para retornar os filmes pelo id
const buscarFilme = async function(id) {

    if(id == '' || id == null || id == undefined || isNaN(id)){
        return message.error_required_fields
    } else{

            let filmeJson = {}

            let resultfilme = await filmeDAO.selectByIdFilme(id)

            if(resultfilme)
                filmeJson.status = true
                filmeJson.status_code = 200
                filmeJson.books = resultfilme
                
                return filmeJson
         }
    }

    // Filtrar filmes
const filtrarFilmes = async function(nome, categoria, duracao) {

    let filmeJson = {}

    let resultFilme = await filmeDAO.selectFilmeByFiltro(
        nome,
        categoria,
        duracao
    )

    if(resultFilme){
        filmeJson.status = true
        filmeJson.status_code = 200
        filmeJson.filmes = resultFilme
        return filmeJson
    } else {
        return message.error_not_fund
    }
}


module.exports = {
    listarFilmes,
    buscarFilme,
    filtrarFilmes
}