import express from "express"
import {PORT} from "./config.js"
import morgan from "morgan"
import productoRouter from "./routers/product.route.js"
import usuarioRouter from "./routers/usuario.route.js"

const app =express()

app.use(morgan("dev"))

//middelwares
app.use(express.json())
app.use(express.urlencoded({extended:false}))

app.use(productoRouter)
app.use(usuarioRouter) 

app.get('/', (req, res) => {
  res.send('Hola mundo')
})

app.listen(PORT, () => {
  console.log('Server is running on http://localhost:' + PORT)
})