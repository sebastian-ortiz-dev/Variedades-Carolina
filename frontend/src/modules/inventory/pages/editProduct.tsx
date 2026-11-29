import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useLoaderData } from "react-router";
import { ArrowLeft, ImagePlus, Info, Lock, Package, Save, X } from "lucide-react";
import { GetOneProduct } from "../services/inventory";
import { GetCategories } from "../services/categories";
import { GetMeasurements } from "../services/measurementUnits";
import { GetIva } from "../services/iva";

const TASA_BCV = 744.6;

type ProductoForm = {
  nombre: string;
  product_codigo_barra: string;
  id_categoria: string;
  id_medida: string;
  iva: string;
  precio_compra: string;
  porcentaje_ganancia: string;
  cantidad_minima: string;
  descripcion: string;
};

const inputClass = "w-full bg-gray-50 border border-gray-200 rounded-xl px-3 text-sm text-gray-800 placeholder:text-gray-400 focus:bg-white focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/15 transition-all h-11";
const monoClass = `${inputClass} font-mono`;
const textareaClass = "w-full bg-gray-50 border border-gray-200 rounded-xl px-3 text-sm text-gray-800 placeholder:text-gray-400 focus:bg-white focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/15 transition-all resize-none py-2.5";
const labelClass = "block text-sm font-semibold text-gray-700 mb-2";
const formatoVES = new Intl.NumberFormat("es-VE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const formatoUSD = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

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
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current || !product || categories.length === 0 || measurement.length === 0 || ivaOptions.length === 0) return;

    initialized.current = true;
    setForm({
      nombre: product.nombre,
      product_codigo_barra: product.product_codigo_barra,
      id_categoria: categories.find((item) => item.nombre === product.categoria)?.id ?? "",
      id_medida: measurement.find((item) => item.nombre === product.medida)?.id ?? "",
      iva: ivaOptions.find((item) => item.iva === product.iva)?.id ?? "",
      precio_compra: String(product.precio_compra),
      porcentaje_ganancia: String(product.porcentaje_ganancia),
      cantidad_minima: String(product.cantidad_minima),
      descripcion: product.descripcion,
    });
  }, [product, categories, measurement, ivaOptions]);

  if (productData.isLoading) {
    return (
      <div className="p-6 bg-[#F7F6F3] min-h-screen">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 text-center text-sm text-gray-500">Cargando producto...</div>
        </div>
      </div>
    );
  }

  if (productData.isError || !product) {
    return (
      <div className="p-6 bg-[#F7F6F3] min-h-screen">
        <div className="max-w-6xl mx-auto space-y-4">
          <Link to="/inventory/list" className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-emerald-700 transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" />
            Volver al inventario
          </Link>
          <div className="bg-red-50 p-4 rounded-2xl border border-red-200 shadow-sm">
            <p className="text-sm text-red-700 font-semibold">No se pudo cargar el producto. Recarga la página o intenta más tarde.</p>
          </div>
        </div>
      </div>
    );
  }

  const update = (field: keyof ProductoForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setAviso(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAviso(true);
  };

  const cantidad = product.cantidad;
  const idProductoVisual = product.id_product_visual;
  const imagen = product.imagen || "product_defecto.jpg";
  const imagenUrl = imagen === "product_defecto.jpg" ? `${import.meta.env.VITE_IMAGES}/${imagen}` : `${import.meta.env.VITE_IMAGES}/products/${imagen}`;

  const costo = Number(form.precio_compra) || 0;
  const margen = Number(form.porcentaje_ganancia) || 0;
  const precioUSD = costo * (1 + margen / 100);
  const precioVES = precioUSD * TASA_BCV;
  const ivaValor = ivaOptions.find((opcion) => opcion.id === form.iva)?.iva ?? 0;
  const ivaMonto = (precioVES * ivaValor) / 100;
  const totalVES = precioVES + ivaMonto;
  const categoria = categories.find((item) => item.id === form.id_categoria)?.nombre ?? "Sin categoría";
  const medida = measurement.find((item) => item.id === form.id_medida)?.nombre ?? "Sin medida";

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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <section className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="flex items-center gap-3 p-5 border-b border-gray-100">
              <div className="p-2.5 bg-emerald-50 rounded-xl text-emerald-700 border border-emerald-100">
                <Package className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900">Datos del producto</h2>
                <p className="text-xs text-gray-500">El precio de venta se calcula, no se guarda.</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-5 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className={labelClass}>Nombre del producto</label>
                  <input value={form.nombre} onChange={(event) => update("nombre", event.target.value)} placeholder="Ej: Harina Mary 1Kg" className={inputClass} />
                </div>

                <div>
                  <label className={labelClass}>Código de barras</label>
                  <input value={form.product_codigo_barra} onChange={(event) => update("product_codigo_barra", event.target.value)} placeholder="Ej: 7591473005393" className={monoClass} />
                </div>

                <div>
                  <label className={labelClass}>Categoría</label>
                  <select value={form.id_categoria} onChange={(event) => update("id_categoria", event.target.value)} className={inputClass}>
                    <option value="">{categorieData.isLoading ? "Cargando..." : "Selecciona una categoría"}</option>
                    {categories.map((item) => (
                      <option key={item.id} value={item.id}>{item.nombre}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Unidad de medida</label>
                  <select value={form.id_medida} onChange={(event) => update("id_medida", event.target.value)} className={inputClass}>
                    <option value="">{measurementData.isLoading ? "Cargando..." : "Selecciona una medida"}</option>
                    {measurement.map((item) => (
                      <option key={item.id} value={item.id}>{item.nombre} ({item.abreviatura})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Alícuota de IVA</label>
                  <select value={form.iva} onChange={(event) => update("iva", event.target.value)} className={inputClass}>
                    <option value="">{ivaData.isLoading ? "Cargando..." : "Selecciona la alícuota"}</option>
                    {ivaOptions.map((item) => (
                      <option key={item.id} value={item.id}>{item.iva > 0 ? `${item.iva}%` : "Exento (0%)"}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Precio de compra (USD)</label>
                  <input type="number" min={0} step="0.01" value={form.precio_compra} onChange={(event) => update("precio_compra", event.target.value)} placeholder="0.00" className={monoClass} />
                </div>

                <div>
                  <label className={labelClass}>Ganancia (%)</label>
                  <input type="number" min={0} step="0.01" value={form.porcentaje_ganancia} onChange={(event) => update("porcentaje_ganancia", event.target.value)} placeholder="Ej: 30" className={monoClass} />
                </div>

                <div>
                  <label className={labelClass}>Stock mínimo</label>
                  <input type="number" min={0} value={form.cantidad_minima} onChange={(event) => update("cantidad_minima", event.target.value)} className={monoClass} />
                </div>

                <div>
                  <label className={labelClass}>Stock actual</label>
                  <div className="flex items-center gap-2 h-11 px-3 rounded-xl border border-gray-200 bg-gray-100 text-sm text-gray-500">
                    <Lock className="w-4 h-4" />
                    <span className="font-mono font-semibold">{cantidad}</span>
                    <span className="ml-auto text-[10px] font-bold uppercase text-gray-400">Solo movimientos</span>
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className={labelClass}>Descripción del producto (opcional)</label>
                  <textarea rows={3} value={form.descripcion} onChange={(event) => update("descripcion", event.target.value)} placeholder="Detalles adicionales del producto..." className={textareaClass} />
                </div>
              </div>

              <div className="flex items-start gap-2 text-xs text-blue-800 bg-blue-50 border border-blue-100 rounded-xl p-3">
                <Info className="w-4 h-4 mt-0.5 shrink-0 text-blue-600" />
                <p>Solo se enviarán los campos que modifiques. El stock y el precio de venta no forman parte del formulario.</p>
              </div>

              <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row gap-3">
                <button type="submit" className="cursor-pointer flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white rounded-xl transition-colors bg-emerald-700 hover:bg-emerald-800">
                  <Save className="w-4 h-4" />
                  Guardar cambios
                </button>
                <Link to="/inventory/list" className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-gray-600 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-xl transition-colors">
                  <X className="w-4 h-4" />
                  Cancelar
                </Link>
              </div>
            </form>
          </section>

          <aside className="space-y-6">
            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-bold text-gray-900">Vista del producto</h2>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${ivaValor > 0 ? "bg-blue-50 text-blue-700" : "bg-gray-100 text-gray-500"}`}>
                  {ivaValor > 0 ? `IVA ${ivaValor}%` : "Exento"}
                </span>
              </div>

              <img src={imagenUrl} alt={`imagen_${form.nombre.toLocaleLowerCase().replaceAll(" ", "_").trim()}`} className="w-full h-44 object-cover rounded-xl border border-gray-100 bg-gray-50" />

              <button type="button" disabled className="mt-3 w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-gray-400 bg-gray-50 border border-dashed border-gray-200 rounded-xl cursor-not-allowed">
                <ImagePlus className="w-4 h-4" />
                Cambiar imagen (pendiente)
              </button>

              <div className="mt-4 space-y-3">
                <div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase">Nombre</span>
                  <p className="text-sm font-semibold text-gray-800">{form.nombre || "Sin nombre"}</p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase">Categoría</span>
                    <p className="text-sm text-gray-700">{categoria}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase">Medida</span>
                    <p className="text-sm text-gray-700">{medida}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 border-t border-gray-100 pt-3">
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase">Stock</span>
                    <p className="font-mono font-bold text-gray-900">{cantidad}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase">Mínimo</span>
                    <p className="font-mono font-bold text-gray-900">{form.cantidad_minima}</p>
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase">ID visual</span>
                  <p className="font-mono text-[11px] text-gray-500 truncate">{idProductoVisual}</p>
                </div>
              </div>
            </section>

            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h2 className="text-sm font-bold text-gray-900">Precio de venta</h2>
              <p className="text-xs text-gray-500 mt-1">Calculado con el costo, la ganancia y la tasa BCV.</p>

              <div className="mt-4 rounded-xl bg-amber-50/60 border border-amber-100 p-4">
                <span className="text-[10px] font-bold text-amber-800 uppercase">Tasa BCV</span>
                <p className="text-lg font-extrabold text-gray-900">
                  {formatoVES.format(TASA_BCV)} <span className="text-xs text-gray-500 font-bold">VES</span>
                </p>
              </div>

              <div className="mt-3 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Costo</span>
                  <span className="font-mono font-semibold text-gray-800">${formatoUSD.format(costo)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Ganancia</span>
                  <span className="font-semibold text-emerald-600">{margen}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Precio en USD</span>
                  <span className="font-mono font-semibold text-gray-800">${formatoUSD.format(precioUSD)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Precio sin IVA</span>
                  <span className="font-mono font-semibold text-gray-800">{formatoVES.format(precioVES)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">IVA ({ivaValor}%)</span>
                  <span className="font-mono font-semibold text-gray-800">{formatoVES.format(ivaMonto)}</span>
                </div>
                <div className="flex justify-between border-t border-gray-100 pt-2">
                  <span className="font-semibold text-gray-700">Total</span>
                  <span className="font-mono font-bold text-gray-900">{formatoVES.format(totalVES)} VES</span>
                </div>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
