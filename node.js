const express = require('express')
const mysql = require('mysql2')
const cors = require('cors')
const bcrypt = require('bcrypt')
const HTTP_PORT = 8000
 
var app = express()
app.use(cors())
app.use(express.json())
 
const objConnectionData = {
    host: 'localhost',
    user: 'root',
    port:3306,
    password: 'Mickey2025!',
    database: 'testProject'
}
 
const conProject = mysql.createConnection(
    objConnectionData
)