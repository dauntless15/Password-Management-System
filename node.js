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

app.listen(HTTP_PORT, () => {
    console.log('Listening on port ',HTTP_PORT)
})

app.post('/insertInfo',(req,res,next)=>{
    let strEmail = req.body.email
    let strWebsite = req.body.website
    let strPassword = req.body.password
    console.log(strProject)
    conTrees.connect(err => {
        if(err){
            console.error("Connection did not work because", err)
        } else {
            console.log('Success')
            let strQuery = "INSERT INTO userInfo VALUES (?,?,?)"
            conTrees.query(strQuery,[strEmail,strWebsite,strPassword], (err, results, fields) => {
                if(err){
                    console.error('Error again',err)
                    res.status(404).json(
                        err
                    )
                } else {
                    console.log(results)
                    res.status(200).json(
                        {message:"success"}
                    )
                }
            })
        }
    })
})

app.get('/grabInfo',(req,res,next)=>{
    let strEmail = req.query.email
    let strWebsite = req.query.website
    console.log(strEmail)
    conTrees.connect(err => {
        if(err){
            console.error("Connection did not work because", err)
        } else {
            console.log('Success')
            let strQuery = "SELECT password FROM userInfo WHERE Email = ? AND Website = ?"
            conTrees.query(strQuery,[strEmail],[strWebsite], (err, results, fields) => {
                if(err){
                    console.error('Error again',err)
                    res.status(404).json(
                        err
                    )
                } else {
                    console.log(results)
                    res.status(200).json(
                        results
                    )
                }
            })
        }
    })
})
