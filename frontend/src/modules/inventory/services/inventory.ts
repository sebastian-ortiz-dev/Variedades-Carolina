import { ApiClient }  from '../../../config/axiosConfig';
import type { ListParameters, ListCatalogComplete, GetInventoryCatalog, OneProduct, UpdateProductI }  from "../types/inventoryInterfaces";

export const GetListInventory = async (filters: ListParameters): Promise<ListCatalogComplete> => {
    const data = await ApiClient.get<ListCatalogComplete>("/inventory/products", {params: {
      q: filters.q || "",             
      categoria: filters.categoria || "",
      lowStock: filters.lowStock,
      cursor: filters.cursor || "",
      limit: filters.limit || 12,
    },})
    return data.data;
};

export const GetProducts = async(payload: string): Promise<GetInventoryCatalog[]> => {
  const data = await ApiClient.get<GetInventoryCatalog[]>(`inventory/products/search?q=${payload}`);
  return data.data;
}

export const GetOneProduct = async(id: string): Promise<OneProduct> => {
  const data = await ApiClient.get<OneProduct>(`/inventory/products/${id}`);
  return data.data;
}

export const PathcUpdateProduct = async (payload: UpdateProductI) => {
    const formData = new FormData();

    if (payload.nombre !== undefined) formData.append("nombre", payload.nombre);
    if (payload.product_codigo_barra !== undefined) formData.append("product_codigo_barra", payload.product_codigo_barra);
    if (payload.precio_compra !== undefined) formData.append("precio_compra", String(payload.precio_compra));
    if (payload.porcentaje_ganancia !== undefined) formData.append("porcentaje_ganancia", String(payload.porcentaje_ganancia));
    if (payload.descripcion !== undefined) formData.append("descripcion", payload.descripcion);
    if (payload.categoria !== undefined) formData.append("categoria", payload.categoria);
    if (payload.medida !== undefined) formData.append("medida", payload.medida);
    if (payload.iva !== undefined) formData.append("iva", String(payload.iva));
    if (payload.cantidad_minima !== undefined) formData.append("cantidad_minima", String(payload.cantidad_minima));
    if (payload.imagen !== undefined) formData.append("imagen", payload.imagen);

    const data = await ApiClient.patch(`/inventory/products/${payload.id}`, formData);
    return data;
}

export const DeleteProduct = async(payload: string) => {
  const data = await ApiClient.delete(`inventory/products/${payload}`);
  return data;
}