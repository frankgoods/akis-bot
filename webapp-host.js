const express = require('express')
const app = express()
const http = require('http')
const fs = require('fs')
const port = 3000

app.use(express.static('/Users/akmalislomov/Desktop/Новая папка/public'));

const httpsOptions = {
  // key: fs.readFileSync('./keys/key.pem'),
  // cert: fs.readFileSync('./keys/cert.pem')
}

const server = http.createServer(httpsOptions, app).listen(port, () => {
  console.log('server running at ' + port)
})