import { pool } from "../db.js";

export const getUsuarios = async (requestAnimationFrame, res) => {
    const result = await
    pool.query('SELECT * FROM usuarios');
    res.json(result.rows);
};

export const getUsuario = async (req, res) =>{
    const {id} = req.params; 
    const result = await
    pool.query('SELECT * FROM usuarios WHERE "id-usuario" = $1', [id]);
    if (result.rows.length ===0)
        return res.status(404).json({ message: "usuario no encontrado"});
    res.json(result.rows[0]);
    };

    export const crearUsuario = async (req, res) => {
        const { nombre, correo, contraseña} = req.body;
        const result = await pool.query( 'INSERT INTO usuarios (nombre, correo, contraseña) VALUES ($1, $2, $3) RETURNING *', [nombre, correo, contraseña]);
        res.json(result.rows[0]);
    };

    export const deleteUsuario = async (req, res) => {
        const {id} = req.params;
        const result = await
        pool.query ('DELETE FROM usuarios WHERE "id-usuario" = $1 RETURNING *', [id]);
        if (result.rowCount===0) return res.status(404).json({ message: "usuario no encontrado"});
        res.json({ message: "usuario eliminado", usuario: result.rows[0]});
    };

    export const updateUsuario = async (req, res) => {
        try {
        const { id } = req.params;
        const { nombre, correo, contraseña } = req.body;

        const result = await pool.query('UPDATE usuarios SET nombre = $1, correo = $2, contraseña = $3 WHERE "id-usuario" = $4 RETURNING *', [nombre, correo, contraseña, id]);
        if (result.rows.length ===0) { return res.status(404).json({ message: "usuario no encontrado"});
        }
        res.json(result.rows[0]);
        } catch (error) {
            res.status(500).json({ error: error.message});
        }
    };