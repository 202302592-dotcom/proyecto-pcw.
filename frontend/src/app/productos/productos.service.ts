import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";

@Injectable({
    providedIn: 'root'
})

export class ProductosService {
    constructor(
        private httpClient : HttpClient
    ){}

    getProductos(){
        return this.httpClient.get('http://localhost:4000/productos/getall', {})
    }

    crearProducto(producto: any){
        return this.httpClient.post('http://localhost:4000/productos/crear', { descripcion: producto.descripcion, precio: producto.precio })
    }

    editarProducto(producto: any){
        return this.httpClient.put('http://localhost:4000/productos/editar/' + producto.id_producto, { descripcion: producto.descripcion, precio: producto.precio })
    }

    eliminarProducto(id:string){
        return this.httpClient.delete('http://localhost:4000/productos/eliminar/' + id, {})
    }

} 