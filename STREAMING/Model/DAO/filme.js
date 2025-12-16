// Model responsável por fazer o CRUD no BD

//Import da biblioteca de manipulação do SQL
const { prismaClient } =  require('@prisma/client')

//Cria um objeto do PrismaClient para ser utilizado
const prisma = new PrismaClient()

// Função para retornar todos os filmes do BD
const selectAllFilme = async function(){
    let sql = 'select * from tbl_filme order by id desc'
    let rsfilmes = await prisma.$queryRawUnsafe(sql)

    if(rsfilmes.length > 0 )
        return rsfilmes
    else
        return false
}

// Função para buscar filme por id
const selectByIdFilme = async function(id){
    let sql = 'select * from tbl_filme where id'+id
    let rsfilmes = await prisma.$queryRawUnsafe(sql)

    if(rsfilmes.length > 0 )
        return rsfilmes
    else
        return false
}

// Filtrar filmes por nome, categoria e duração
const selectFilmeByFiltro = async function(nome, categoria, duracao){

    let sql = `
        select 
            tbl_filme.id,
            tbl_filme.titulo,
            tbl_filme.tempo,
            tbl_categoria.nome as categoria
        from tbl_filme
        inner join tbl_categoria
            on tbl_categoria.id = tbl_filme.id_categoria
        where 1 = 1
    `

    if(nome){
        sql += ` and tbl_filme.titulo like '%${nome}%'`
    }

    if(categoria){
        sql += ` and tbl_filme.id_categoria = ${categoria}`
    }

    if(duracao){
        sql += ` and tbl_filme.tempo <= ${duracao}`
    }

    sql += ` order by tbl_filme.id desc`

    let rsFilmes = await prisma.$queryRawUnsafe(sql)

    if(rsFilmes.length > 0)
        return rsFilmes
    else
        return false
}


module.exports =  {
    selectAllFilme,
    selectByIdFilme,
    selectFilmeByFiltro
}