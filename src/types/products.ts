import type { ICategory } from "./categoria";

export interface Product {
    id: number;
    nombre: string;
    descripcion: string;
    precio: number;
    imagen: string;
    categorias: ICategory; }

export interface CartItem {
    product: Product;
    cantidad: number;
}