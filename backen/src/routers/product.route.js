import {Router} from "express"
import { getProductos, getProducto, crearProducto, deleteProducto, updateProducto } from "../controllers/product.controller.js"

const router =Router()

router.get('/productos', getProductos)
router.get('/productos/:id', getProducto)
router.post('/productos/crear', crearProducto)
router.delete('/productos/:id', deleteProducto);
router.put('/productos/:id', updateProducto);

export default router 