import { Router } from "express";
import { getUsuarios, getUsuario, crearUsuario, deleteUsuario, updateUsuario} from "../controllers/usuario.controller.js";
    const router = Router();
    router.get('/usuarios', getUsuarios);
    router.get('/usuarios/:id', getUsuario);
    router.post('/usuarios/crear', crearUsuario);
    router.delete('/usuarios/:id', deleteUsuario);
    router.put('/usuarios/:id', updateUsuario);

    export default router;
