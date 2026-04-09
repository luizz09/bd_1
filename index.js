const express = require('express')
const app = express()
const cors = require('cors')

const PORT = 3000
const hostname = 'localhost' // 127.0.0.1
const conn = require('./db/conn')
const clienteController = require('./controller/cliente.controller')

// ----------------- middleware ---------------
app.use(express.urlencoded({extended: true}))
app.use(express.json())
app.use(cors())
// --------------------------------------------
app.post('/cliente', clienteController.cadastrar)
app.post('/clientes', clienteController.listar)
// --------------------------------------------

conn.sync()
.then(()=> {
    app.listen(PORT, hostname, ()=>{
        console.log(`Servidor rodando em ${hostname}:${PORT}`)
    })
})    
.catch((err)=>{
        console.error('Erro ao conectar com banco', err)
})