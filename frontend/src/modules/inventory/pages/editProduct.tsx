import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useLoaderData } from "react-router";
import type { ProductoForm } from "../types/inventoryInterfaces";
import { ArrowLeft, Info } from "lucide-react";
import { GetOneProduct } from "../services/inventory";
import { GetCategories } from "../services/categories";
import { GetMeasurements } from "../services/measurementUnits";
import { GetIva } from "../services/iva";
import FormUpdate from "../components/formUpdateProduct";
import AsideProduct from "../components/updateProductAside";

export default function EditProductPage() {
  const { id } = useLoaderData();
  const productData = useQuery({ queryKey: ['product', id], queryFn: () => GetOneProduct(id) });
  const categorieData = useQuery({ queryKey: ['categories'], queryFn: () => GetCategories() });
  const measurementData = useQuery({ queryKey: ['measurement'], queryFn: () => GetMeasurements() });
  const ivaData = useQuery({ queryKey: ['iva'], queryFn: () => GetIva() });

  const product = productData.data;
  const categories = categorieData.data ?? [];
  const measurement = measurementData.data ?? [];
  const ivaOptions = ivaData.data ?? [];

  const [form, setForm] = useState<ProductoForm>({ nombre: "", product_codigo_barra: "", id_categoria: "", id_medida: "", iva: "", precio_compra: "", porcentaje_ganancia: "", cantidad_minima: "", descripcion: "" });
  const [aviso, setAviso] = useState(false);

  useEffect(() => {
    setForm({
      nombre: product?.nombre ?? "",
      product_codigo_barra: product?.product_codigo_barra ?? "",
      id_categoria: categories.find((item) => item.nombre === product?.categoria)?.id ?? "",
      id_medida: measurement.find((item) => item.nombre === product?.medida)?.id ?? "",
      iva: ivaOptions.find((item) => item.iva === product?.iva)?.id ?? "",
      precio_compra: String(product?.precio_compra),
      porcentaje_ganancia: String(product?.porcentaje_ganancia),
      cantidad_minima: String(product?.cantidad_minima),
      descripcion: product?.descripcion ?? "",
    });
  }, [product, categories, measurement, ivaOptions]);


  const update = (field: keyof ProductoForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setAviso(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAviso(true);
  };

  return (
    <div className="p-6 bg-[#F7F6F3] min-h-screen">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3">
          <div>
            <Link to="/inventory/list" className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-emerald-700 transition-colors mb-2">
              <ArrowLeft className="w-3.5 h-3.5" />
              Volver al inventario
            </Link>
            <h1 className="text-2xl font-bold text-gray-900">Editar producto</h1>
            <p className="text-sm text-gray-500 mt-1">Actualiza los datos del producto. El stock solo cambia con movimientos.</p>
          </div>

          <span className="inline-flex items-center gap-1.5 self-start md:self-auto bg-white border border-gray-200 text-gray-600 text-xs font-semibold px-3 py-1.5 rounded-full">
            <Info className="w-3.5 h-3.5 text-emerald-600" />
            Datos del inventario
          </span>
        </div>

        {aviso && (
          <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 shadow-sm">
            <p className="text-sm text-amber-800 font-semibold">El guardado todavía no está conectado al backend.</p>
          </div>
        )}

        {productData.isLoading ? 
          <div className="p-6 bg-[#F7F6F3] min-h-screen">
            <div className="max-w-6xl mx-auto">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 text-center text-sm text-gray-500">Cargando producto...</div>
            </div>
          </div>
         : productData.isError || !product ? 
          <div className="bg-red-50 p-4 rounded-2xl border border-red-200 shadow-sm">
            <p className="text-sm text-red-700 font-semibold">No se pudo cargar el producto. Recarga la página o intenta más tarde.</p>
          </div>
         : 
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <FormUpdate handleSubmit={handleSubmit} product={product} update={update} />

            <AsideProduct product={product} />
          </div>
        }        
      </div>
    </div>
  );
}
