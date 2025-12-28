const express = require('express')
const app = express()
const port = 3000
const config = {
    host: 'db',
    user: 'root',
    password: 'root',
    database: 'nodedb'
}
const mysql = require('mysql')
const connection = mysql.createConnection(config)

connection.query(`CREATE TABLE IF NOT EXISTS people (id int not null auto_increment, name varchar(255), primary key (id))`)
connection.query(`INSERT INTO people(name) VALUES('Jose Francisco')`)

app.get('/', (req, res) => {
    connection.query('SELECT name FROM people', (err, results) => {
        if (err) {
            return res.status(500).send(err.message)
        }

        let html = '<h1>Full Cycle Rocks!</h1>'

        results.forEach(row => {
            html += '<p>- ' + row.name + '</p>'
        })

        res.send(html)
    })
})

app.listen(port, () => {
    console.log('Rodando na porta ' + port)
})