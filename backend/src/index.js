import express from "express"
import { PORT } from "./config.js"
import morgan from "morgan"
import cors from "cors"
import productoRoutes from "./routers/product.route.js"
import usuarioRouter from "./routers/usuario.route.js"

const app = express()

app.use(cors());
app.use(morgan("dev"))

//middelwares
app.use(express.json())
app.use(express.urlencoded({extended:false}))

app.use(productoRoutes)
app.use(usuarioRouter)

app.listen(PORT, () => {
  console.log('Server is running on http://localhost:' + PORT)
})