import { Package, Save, Info, Lock, X } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";
import type { UseQueryResult } from "@tanstack/react-query";
import type { ListIva } from "../types/iva";
import type { FormEvent } from "react";
import type { ProductoForm } from "../types/inventoryInterfaces";
import { GetCategories } from "../services/categories";
import { GetMeasurements } from "../services/measurementUnits";

interface propsFormUpdate{
    handleSubmit: (event: FormEvent<HTMLFormElement>) => void;
    product: ProductoForm;
    cantidad: number;
    ivaData: UseQueryResult<ListIva[], Error>;
    ivaOptions:  ListIva[];
    update: (field: keyof ProductoForm, value: string) => void;
    same: boolean;
}

const inputClass = "w-full bg-gray-50 border border-gray-200 rounded-xl px-3 text-sm text-gray-800 placeholder:text-gray-400 focus:bg-white focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/15 transition-all h-11";
const monoClass = `${inputClass} font-mono`;

function FormUpdate({handleSubmit, product, cantidad, ivaData, ivaOptions, update, same}: propsFormUpdate){
    const categorieData = useQuery({ queryKey: ['categories'], queryFn: () => GetCategories() });
    const measurementData = useQuery({ queryKey: ['measurement'], queryFn: () => GetMeasurements() });

    const categories = categorieData.data ?? [];
    const measurement = measurementData.data ?? [];

    return(
        <>
            <section className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="flex items-center gap-3 p-5 border-b border-gray-100">
                    <div aria-hidden="true" className="p-2.5 bg-emerald-50 rounded-xl text-emerald-700 border border-emerald-100">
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
                            <label htmlFor="editar-nombre" className="block text-sm font-semibold text-gray-700 mb-2">Nombre del producto</label>
                            <input id="editar-nombre" name="nombre" value={product?.nombre} onChange={(event) => update("nombre", event.target.value)} placeholder="Ej: Harina Mary 1Kg" className={inputClass} />
                        </div>

                        <div>
                            <label htmlFor="editar-codigo" className="block text-sm font-semibold text-gray-700 mb-2">Código de barras</label>
                            <input id="editar-codigo" value={product?.product_codigo_barra} onChange={(event) => update("product_codigo_barra", event.target.value)} placeholder="Ej: 7591473005393" className={monoClass} />
                        </div>

                        <div>
                            <label htmlFor="editar-categoria" className="text-sm font-semibold text-gray-700 mb-2 flex">Categoría</label>
                            <select id="editar-categoria" onChange={(event) => update("id_categoria", event.target.value)} className={inputClass}>
                                <option value="">{categorieData.isLoading ? "Cargando..." : "Selecciona una categoría"}</option>
                                {categories.map((item) => (
                                    <option key={item.id} value={item.id}>{item.nombre}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label htmlFor="editar-medida" className="flex text-sm font-semibold text-gray-700 mb-2">Unidad de medida</label>
                            <select id="editar-medida" onChange={(event) => update("id_medida", event.target.value)} className={inputClass}>
                                <option value="">{measurementData.isLoading ? "Cargando..." : "Selecciona una medida"}</option>
                                {measurement.map((item) => (
                                    <option key={item.id} value={item.id}>{item.nombre} ({item.abreviatura})</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label htmlFor="editar-iva" className="flex text-sm font-semibold text-gray-700 mb-2">Alícuota de IVA</label>
                            <select id="editar-iva" onChange={(event) => update("iva", event.target.value)} className={inputClass}>
                                <option value="">{ivaData.isLoading ? "Cargando..." : "Selecciona la alícuota"}</option>
                                {ivaOptions.map((item) => (
                                    <option key={item.id} value={item.id}>{item.iva > 0 ? `${item.iva}%` : "Exento (0%)"}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label htmlFor="editar-precio-compra" className="block text-sm font-semibold text-gray-700 mb-2">Precio de compra (USD)</label>
                            <input id="editar-precio-compra" type="number" min={0} step="1" value={product?.precio_compra} onChange={(event) => update("precio_compra", event.target.value)} placeholder="0.00" className={monoClass} />
                        </div>

                        <div>
                            <label htmlFor="editar-ganancia" className="block text-sm font-semibold text-gray-700 mb-2">Ganancia (%)</label>
                            <input id="editar-ganancia" type="number" min={0} step="0.1" value={product?.porcentaje_ganancia} onChange={(event) => update("porcentaje_ganancia", event.target.value)} placeholder="Ej: 30" className={monoClass} />
                        </div>

                        <div>
                            <label htmlFor="editar-stock-minimo" className="block text-sm font-semibold text-gray-700 mb-2">Stock mínimo</label>
                            <input id="editar-stock-minimo" type="number" min={0} value={product?.cantidad_minima} onChange={(event) => update("cantidad_minima", event.target.value)} className={monoClass} />
                        </div>

                        <div>
                            <span className="block text-sm font-semibold text-gray-700 mb-2">Stock actual</span>
                            <div className="flex items-center gap-2 h-11 px-3 rounded-xl border border-gray-200 bg-gray-100 text-sm text-gray-500">
                                <Lock aria-hidden="true" className="w-4 h-4" />
                                <span className="font-mono font-semibold">{cantidad}</span>
                                <span className="ml-auto text-[10px] font-bold uppercase text-gray-400">Solo movimientos</span>
                            </div>
                        </div>

                        <div className="md:col-span-2">
                            <label htmlFor="editar-descripcion" className="block text-sm font-semibold text-gray-700 mb-2">Descripción del producto (opcional)</label>
                            <textarea id="editar-descripcion" rows={3} value={product?.descripcion} onChange={(event) => update("descripcion", event.target.value)} placeholder="Detalles adicionales del producto..." className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 text-sm text-gray-800 placeholder:text-gray-400 focus:bg-white focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/15 transition-all resize-none py-2.5" />
                        </div>
                    </div>

                    <div className="flex items-start gap-2 text-xs text-blue-800 bg-blue-50 border border-blue-100 rounded-xl p-3">
                        <Info aria-hidden="true" className="w-4 h-4 mt-0.5 shrink-0 text-blue-600" />
                        <p>Solo se enviarán los campos que modifiques. El stock y el precio de venta no forman parte del formulario.</p>
                    </div>

                    <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row gap-3">
                        <button disabled={same} type="submit" className="cursor-pointer flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white rounded-xl transition-colors bg-emerald-700 hover:bg-emerald-800">
                            <Save aria-hidden="true" className="w-4 h-4" />
                            Guardar cambios
                        </button>
                        <Link to="/inventory/list" className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-gray-600 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-xl transition-colors">
                            <X aria-hidden="true" className="w-4 h-4" />
                            Cancelar
                        </Link>
                    </div>
                </form>
            </section>
        </>
    )
}

export default FormUpdate;