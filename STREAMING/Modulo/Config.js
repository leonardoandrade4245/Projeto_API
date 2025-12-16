//Arquivo de conf de erros ou acertos

const error_not_fund = {status: false, status_code: 404, message: "Nenhum Arquivo encontrado"}
const error_required_fields = {status: false, status_code: 400, message: "Não foi possível encontrar o ID"}


module.exports = {
    error_not_fund,
    error_required_fields
}
