import {pool} from  "../db.js"

export const getProductos = async (req, res) => {
    const data = await pool.query("SELECT * FROM public.productos ORDER BY id_producto ASC;")
    res.json(data.rows)
}

export const getProducto = async (req, res) => {
    const id = parseInt (req.params.id)
    const data = await pool.query("SELECT * FROM public.productos WHERE id_producto = $1;", [id])
    res.json(data.rows)
}

export const crearProducto = async (req, res) => {
    try {

        const {descripcion, precio} = req.body

        const {rows} = await pool.query(
           "INSERT INTO public.productos ( descripcion, precio) VALUES($1, $2) RETURNING *; ",
           [descripcion, precio]
        )
        res.json(rows[0])
    } catch (error) {
        return res.json({error: error.message})
    }
}

export const deleteProducto = async (req, res) =>{
    const {id} = req.params;
    const result = await
    pool.query('DELETE FROM productos WHERE "id_producto" = $1 RETURNING *', [id]);
    if (result.rowCount === 0) {
        return
        res.status(404).json({message: "producto no encontrado"});
}
        res.json({message: "producto eliminado", producto: result.rows[0]});
}


export const updateProducto = async (req, res) => {
    const {id} = req.params;
    const {descripcion, precio} = req.body;

    const result = await pool.query('UPDATE productos SET descripcion = $1, precio = $2 WHERE id_producto = $3 RETURNING *', [descripcion, precio, id]);
    if (result.rows.length === 0){
        return
        res.status(404).json({ message: "producto no encontrado"});
    }
    res.json(result.rows[0]);
}
