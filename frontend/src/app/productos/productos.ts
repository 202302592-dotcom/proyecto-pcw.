import { Component, signal } from "@angular/core";
import { CommonModule } from '@angular/common';
import { ProductosService } from "./productos.service";
import { FormsModule } from '@angular/forms'; 
import { take } from "rxjs";

@Component({
    selector: 'app-productos',
    templateUrl: './productos.html',
    imports: [CommonModule, FormsModule],
    styleUrl: './productos.css',
})

export class ProductosComponent {
    public producto : any = signal([])
    public productoCrear :any = {
        descripcion: "",
        precio:""
    }
    public productoEditar :any = {
        id_producto: "",
        descripcion: "",
        precio:""
    }
    public productoEliminar :any = {}
    constructor(
       public productosService : ProductosService
    ){
        this.producto.set([])
        this.getProductos()
    }

    getProductos(){
        console.log('Obteniendo productos...')
        this.productosService.getProductos().pipe(take(1)).subscribe((data : any) => {
            console.log('data', data)
            this.producto.set(data)
        })
    }

    crearProducto(){
        this.productosService.crearProducto(this.productoCrear).pipe(take(1)).subscribe((res) => {
            console.log(res);
            this.getProductos()
            this.productoCrear =  {
                    descripcion: "",
                    precio:""
                }
        })
    }

    editarProducto(){
        this.productosService.editarProducto(this.productoEditar).pipe(take(1)).subscribe((res) => {
            console.log(res);
            this.getProductos()
        })
    }

     selectProductoEditar(producto: any){
        this.productoEditar = {...producto}
        console.log("Producto a editar", this.productoEditar);
        
    }

    selectProductoEliminar(producto: any){
        this.productoEliminar = {...producto}
        console.log("Producto a eliminar", this.productoEliminar);
        
    }

    limpiarProductoElimiar(){
        this.productoEliminar = {}
    }

    eliminarProducto(){
        if ( this.productoEliminar && this.productoEliminar.id_producto > 0 ) {
            this.productosService.eliminarProducto(this.productoEliminar.id_producto).pipe(take(1)).subscribe((res) =>{
                console.log(res);
                this.getProductos()
            })
        }
    }

}