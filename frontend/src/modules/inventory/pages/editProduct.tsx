import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import type { AxiosError } from "axios";
import type { ApiErrorBody } from "../../../types/errorBody";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Link, useLoaderData, useNavigate } from "react-router";
import type { ProductoForm } from "../types/inventoryInterfaces";
import { ArrowLeft, Info } from "lucide-react";
import { GetOneProduct } from "../services/inventory";
import { PathcUpdateProduct } from "../services/inventory";
import { GetIva } from "../services/iva";
import FormUpdate from "../components/formUpdateProduct";
import AsideProduct from "../components/updateProductAside";

export default function EditProductPage() {
  const navigate = useNavigate()
  const { id } = useLoaderData();
  const mutationUpdateProduct = useMutation({mutationFn: PathcUpdateProduct})
  const [image, setImage] = useState<File | null>(null);
  const [same, setSame] = useState<boolean>(true);
  const productData = useQuery({ queryKey: ['product', id], queryFn: () => GetOneProduct(id) });
  const ivaData = useQuery({ queryKey: ['iva'], queryFn: () => GetIva() });
  const product = productData.data;
  const ivaOptions = ivaData.data ?? [];

  const [form, setForm] = useState<ProductoForm>({ nombre: "", product_codigo_barra: "", id_categoria: "", id_medida: "", iva: "", precio_compra: 0, porcentaje_ganancia: 0, cantidad_minima: 0, descripcion: "" });
  const [error, setError] = useState("");

  useEffect(() => {
    setForm({
      nombre: product?.nombre ?? "",
      product_codigo_barra: product?.product_codigo_barra ?? "",
      id_categoria: "",
      id_medida: "",
      iva: "",
      precio_compra: product?.precio_compra ?? 0.0,
      porcentaje_ganancia: product?.porcentaje_ganancia ?? 0.0,
      cantidad_minima: product?.cantidad_minima ?? 0,
      descripcion: product?.descripcion ?? "",
    });
  }, [product, ivaOptions]);

  useEffect(() => {
    if (image) setSame(false);
  }, [image])

  const update = (field: keyof ProductoForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setSame(false);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if(id == ""){
      return
    }

    const formData = new FormData();
    formData.append("nombre", form.nombre);
    formData.append("product_codigo_barra", form.product_codigo_barra);
    formData.append("precio_compra", String(form.precio_compra));
    formData.append("porcentaje_ganancia", String(form.porcentaje_ganancia));
    formData.append("descripcion", form.descripcion);
    formData.append("categoria", form.id_categoria);
    formData.append("medida", form.id_medida);
    formData.append("iva", String(form.iva));
    formData.append("cantidad_minima", String(form.cantidad_minima));
    if (image) formData.append("imagen", image);

    try{
        await mutationUpdateProduct.mutateAsync({ id, formData });
        navigate("/inventory/list", { state: {message: `El producto ${product?.nombre} se actualizó correctamente.`}})
      } catch(error: any){
        const axiosError = error as AxiosError<ApiErrorBody>;
        const message = axiosError.response?.data?.detail ?? axiosError.response?.data?.message ?? "No se pudo actualizar el producto.";
        setError(message);
      }
  };

  return (
    <div className="p-6 bg-[#F7F6F3] min-h-screen">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3">
          <div>
            <Link to="/inventory/list" className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-emerald-700 transition-colors mb-2">
              <ArrowLeft aria-hidden="true" className="w-3.5 h-3.5" />
              Volver al inventario
            </Link>
            <h1 className="text-2xl font-bold text-gray-900">Editar producto</h1>
            <p className="text-sm text-gray-500 mt-1">Actualiza los datos del producto. El stock solo cambia con movimientos.</p>
          </div>

          <span className="inline-flex items-center gap-1.5 self-start md:self-auto bg-white border border-gray-200 text-gray-600 text-xs font-semibold px-3 py-1.5 rounded-full">
            <Info aria-hidden="true" className="w-3.5 h-3.5 text-emerald-600" />
            Datos del inventario
          </span>
        </div>

        {error ? (
          <div role="alert" className="bg-red-50 p-4 rounded-2xl border border-red-200 shadow-sm">
            <p className="text-sm text-red-700 font-semibold">Error: <span className="ml-0.5">{error}</span></p>
          </div>
        ) : null}

        {productData.isLoading ? 
          <div className="p-6 bg-[#F7F6F3] min-h-screen">
            <div className="max-w-6xl mx-auto">
              <div role="status" className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 text-center text-sm text-gray-500">Cargando producto...</div>
            </div>
          </div>
         : productData.isError || !product ? 
          <div role="alert" className="bg-red-50 p-4 rounded-2xl border border-red-200 shadow-sm">
            <p className="text-sm text-red-700 font-semibold">No se pudo cargar el producto. Recarga la página o intenta más tarde.</p>
          </div>
         : 
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <FormUpdate handleSubmit={handleSubmit} product={form} cantidad={product.cantidad} ivaData={ivaData} ivaOptions={ivaOptions} update={update} same={same} />

            <AsideProduct product={product} image={image} formData={form} ivaOptions={ivaOptions} setImagen={setImage} />
          </div>
        }        
      </div>
    </div>
  );
}
