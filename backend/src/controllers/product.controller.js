import {pool} from "../db.js"

export const getProductos = async (req, res) => {
    const data = await pool.query("SELECT * FROM public.productos ORDER BY id_producto ASC;")
    console.log(data.rows);
    res.json(data.rows)
}

export const getProducto = async (req, res) => {
    const id = parseInt(req.params.id)
    const data = await pool.query("SELECT * FROM public.productos WHERE id_producto = $1;",[id])
    res.json(data.rows)
}

export const crearProducto = async (req, res) => {
    try {
        const { descripcion, precio } = req.body
        console.log(descripcion, precio)
        const { rows } = await pool.query(
            "INSERT INTO public.productos (descripcion, precio) VALUES($1,$2) RETURNING *;",
            [descripcion, precio]
        )
        console.log(rows)
        res.status(201).json(rows[0])
    } catch (error) {
        return res.json({error: error.message})
    }
}

export const editarProducto = async (req, res) => {
    try {
        const { id } = req.params;
        const { descripcion, precio } = req.body;
        const { rowCount, rows } = await pool.query(
            `UPDATE public.productos 
             SET descripcion = $1, precio = $2 
             WHERE id_producto = $3 
             RETURNING *;`,
            [descripcion, precio, id]
        );
        if (rowCount === 0) {
            return res.status(404).json({ message: "Producto no encontrado" });
        }
        res.json(rows[0]);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

export const eliminarProducto = async (req, res) => {
    try {
        const { id } = req.params;
        const { rowCount } = await pool.query(
            "DELETE FROM public.productos WHERE id_producto = $1;",
            [id]
        );
        if (rowCount === 0) {
            return res.status(404).json({ message: "Producto no encontrado" });
        }
        res.json({ message: "Producto eliminado correctamente" });

    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

