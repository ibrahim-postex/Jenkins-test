const http = require('http')

const server = http.createServer((req, res) => {
  res.write("Hello from inside Docker!")
  res.end("Hello to Jenkins!")
})

server.listen(3000, () => console.log("Server running on port 3000"))
