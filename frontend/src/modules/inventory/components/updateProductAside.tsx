import { ImagePlus } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { GetLatestRate } from "../../currency/services/servicesRates";
import { GetMinimumCash } from "../services/minimumCashService";
import type { ListIva } from "../types/iva";
import type { OneProduct, ProductoForm } from "../types/inventoryInterfaces";
import { calculatePrices } from "../helpers/roundPrices";

interface propsAside{
    product: OneProduct;
    formData: ProductoForm;
    image: File | null;
    ivaOptions:  ListIva[];
    setImagen: React.Dispatch<React.SetStateAction<File | null>>;
}

function AsideProduct({product, image, formData, ivaOptions, setImagen}: propsAside){
    const rateData = useQuery({queryKey:['latestRate'], queryFn: () => GetLatestRate() })
    const listCash = useQuery({queryKey: ['cash'], queryFn: () => GetMinimumCash()})
    const TASA_BCV = rateData.data?.promedio ?? 0
    const iva = ivaOptions.find(iv => iv.id == formData.iva)?.iva ?? product.iva
    const precioUSD = formData.precio_compra ?? 0;
    const precioVes = calculatePrices((precioUSD * TASA_BCV) / formData.porcentaje_ganancia, listCash.data?.minimum_cash ?? 10);
    const ivaMonto = (precioVes * iva) / 100;

    function truncarTwoDecimals(numberChose: number){
        return Math.trunc(numberChose * 100) / 100;
    }

    return(
        <>
            <aside className="space-y-6">
                <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-sm font-bold text-gray-900">Vista del producto</h2>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${product?.iva > 0 ? "bg-blue-50 text-blue-700" : "bg-gray-100 text-gray-500"}`}>
                    {product?.iva > 0 ? `IVA ${product?.iva}%` : "Exento"}
                    </span>
                </div>

                <img src={product?.imagen === "product_defecto.jpg" ? `${import.meta.env.VITE_IMAGES}/${product?.imagen}` : `${import.meta.env.VITE_IMAGES}/products/${product?.imagen}`} alt={`imagen_${product?.nombre.toLocaleLowerCase().replaceAll(" ", "_").trim()}`} className="w-full h-44 object-cover rounded-xl border border-gray-100 bg-gray-50" />
                
                <label htmlFor="select-image" className="mt-3 w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-gray-400 bg-gray-50 border border-dashed border-gray-200 rounded-xl cursor-pointer hover:bg-gray-100">
                    <input id="select-image" type='file' accept="image/*" className="hidden" onChange={(event) => setImagen(event.target.files?.[0] ?? null)} placeholder="Cambiar imagen"/>
                    <ImagePlus className="w-4 h-4" />
                    {image ? 'Imagen Cargada' : 'Cambiar Imagen'}
                </label>

                <div className="mt-4 space-y-3">
                    <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase">Nombre</span>
                    <p className="text-sm font-semibold text-gray-800">{product?.nombre || "Sin nombre"}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                    <div>
                        <span className="text-[10px] font-bold text-gray-400 uppercase">Categoría</span>
                        <p className="text-sm text-gray-700">{product?.categoria}</p>
                    </div>
                    <div>
                        <span className="text-[10px] font-bold text-gray-400 uppercase">Medida</span>
                        <p className="text-sm text-gray-700">{product?.medida}</p>
                    </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 border-t border-gray-100 pt-3">
                    <div>
                        <span className="text-[10px] font-bold text-gray-400 uppercase">Stock</span>
                        <p className="font-mono font-bold text-gray-900">{product?.cantidad}</p>
                    </div>
                    <div>
                        <span className="text-[10px] font-bold text-gray-400 uppercase">Mínimo</span>
                        <p className="font-mono font-bold text-gray-900">{product?.cantidad_minima}</p>
                    </div>
                    </div>

                    <div>
                        <span className="text-[10px] font-bold text-gray-400 uppercase">ID visual</span>
                        <p className="font-mono text-[11px] text-gray-500 truncate">{product?.id_product_visual}</p>
                    </div>
                </div>
                </section>

                <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                <h2 className="text-sm font-bold text-gray-900">Precio de venta</h2>
                <p className="text-xs text-gray-500 mt-1">Calculado con el costo, la ganancia y la tasa BCV.</p>

                <div className="mt-4 rounded-xl bg-green-50/60 border border-green-100 p-4">
                    <span className="text-[10px] font-bold text-green-800 uppercase">Tasa BCV</span>
                    <p className="text-lg font-extrabold text-gray-900">
                    {TASA_BCV} <span className="text-xs text-gray-500 font-bold">VES</span>
                    </p>
                </div>

                <div className="mt-3 space-y-2 text-sm">
                    <div className="flex justify-between">
                    <span className="text-gray-500">Costo</span>
                    <span className="font-mono font-semibold text-gray-800">${formData.precio_compra}</span>
                    </div>
                    <div className="flex justify-between">
                    <span className="text-gray-500">Ganancia</span>
                    <span className="font-semibold text-emerald-600">{formData.porcentaje_ganancia}%</span>
                    </div>
                    <div className="flex justify-between">
                    <span className="text-gray-500">Precio en USD</span>
                    <span className="font-mono font-semibold text-gray-800">${precioUSD}</span>
                    </div>
                    <div className="flex justify-between">
                    <span className="text-gray-500">Precio sin IVA</span>
                    <span className="font-mono font-semibold text-gray-800">{truncarTwoDecimals(precioVes)}</span>
                    </div>
                    <div className="flex justify-between">
                    <span className="text-gray-500">IVA ({iva}%)</span>
                    <span className="font-mono font-semibold text-gray-800">{truncarTwoDecimals(ivaMonto)}</span>
                    </div>
                    <div className="flex justify-between border-t border-gray-100 pt-2">
                    <span className="font-semibold text-gray-700">Total</span> 
                    <span className="font-mono font-bold text-gray-900">{calculatePrices(precioVes + ivaMonto, listCash.data?.minimum_cash ?? 10)} VES</span>
                    </div>
                </div>
                </section>
            </aside>
        </>
    )
}

export default AsideProduct;