import { Store, NotepadText, TriangleAlert, Check, ArrowBigRight, Coins } from "lucide-react"
import { GetLatestRate } from "../modules/currency/services/servicesRates";
import { GetRates } from "../services/rates";
import { GetCountInventory, GetMinimumInventory } from '../services/inventory';
import type { latestRates } from "../types/interfacesRates";
import type { productsMinimum } from "../types/interfaceProductCount";
import { formatOnlyDate } from "../modules/currency/helper/formatDate";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";

function Dashboard(){
    const rateData = useQuery({queryKey:['latestRate'], queryFn: () => GetLatestRate() });
    const countData = useQuery({queryKey: ['count'], queryFn: () => GetCountInventory()});
    const invetoryData = useQuery({queryKey: ['minimum'], queryFn: () => GetMinimumInventory()});
    const listRatesData = useQuery({queryKey: ['rates'], queryFn: () => GetRates()});
    const count = countData.data?.alert ?? 0;
    const latest = rateData.data;
    const productsMinimum = invetoryData.data ?? []; 
    const rates = listRatesData.data ?? [];

    return(
        <>
            <title>Dashboard</title>
            <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div className="mt-2">
                    <div className="flex items-center gap-2">
                    <Store className="size-15 text-gray-600" aria-hidden="true" />
                    <h1 className="text-2xl font-bold text-gray-800">Panel Principal</h1>
                    </div>
                    <p className="text-xl text-gray-500 mt-1">Resumen operativo de la tienda</p>
                </div>

                <div className="flex items-center gap-3 bg-white border border-gray-100 shadow-sm px-4 py-2.5 rounded-2xl w-fit">
                    <div className="w-9 h-9 rounded-xl bg-linear-to-br from-emerald-500 to-emerald-600 text-white flex items-center justify-center font-bold text-[11px] tracking-wide shrink-0 shadow-sm" aria-hidden="true">
                        BCV
                    </div>
                    <dl className="pr-1">
                        <dt className="text-[11px] uppercase font-semibold tracking-wide text-gray-400 leading-tight">
                            Tasa oficial del día
                        </dt>
                        <dd className="text-lg font-extrabold text-gray-900 tabular-nums">
                            {latest?.promedio ?? 0.00}{" "}
                            <span className="text-xs font-bold text-emerald-600">
                                {latest?.moneda ?? "USD"}
                            </span>
                        </dd>
                    </dl>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <section aria-labelledby="ventas-hoy" className="md:col-span-1 lg:col-span-1 bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-2">
                        <h2 id="ventas-hoy" className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                            Ventas Hoy
                        </h2>
                        <span className="px-2 py-0.5 text-[11px] font-bold text-emerald-700 bg-emerald-50 rounded-full">
                            ↑ +15%
                        </span>
                    </div>
                    <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <span className="text-2xl md:text-3xl font-extrabold text-gray-900">
                            $450.00 <span className="text-xs font-bold text-gray-500">USD</span>
                        </span>
                        <span className="text-base md:text-lg font-bold text-gray-500">
                            / 16,425.00 <span className="text-xs font-semibold">VES</span>
                        </span>
                    </p>
                    <p className="text-xs text-gray-400 mt-2">
                    Calculado a la tasa actual activa
                    </p>
                </section>

                <section aria-labelledby="cuentas-por-cobrar" className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex items-center justify-between">
                    <div>
                    <h2 id="cuentas-por-cobrar" className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                        Cuentas por Cobrar
                    </h2>
                    <p className="text-2xl md:text-3xl font-extrabold text-gray-900 mt-1">
                        $480.00 <span className="text-xs font-bold text-gray-500">USD</span>
                    </p>
                    <p className="text-xs text-indigo-600 font-medium mt-1">
                        3 clientes pendientes
                    </p>
                    </div>
                    <div className="w-11 h-11 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center font-bold shrink-0" aria-hidden="true">
                        <NotepadText />
                    </div>
                </section>

                <section aria-labelledby="stock-critico" className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex items-center justify-between">
                    <div>
                    <h2 id="stock-critico" className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                        Stock Crítico
                    </h2>
                    <p className={"text-2xl md:text-3xl font-extrabold mt-1" + (count == 0 ? " text-green-500" : count <= 5 ? " text-amber-600" : " text-red-500")}>
                        {count} <span className="text-base font-bold text-gray-700">Alertas</span>
                    </p>
                    <p className={"text-xs font-medium mt-1" + (count == 0 ? " text-green-500" : count <= 5 ? " text-amber-600" : " text-red-500")}>
                        Por debajo del stock mínimo
                    </p>
                    </div>
                    <div className={"w-11 h-11 rounded-xl flex items-center justify-center font-bold shrink-0" + (count == 0 ? " text-green-500 bg-green-50" : count <= 5 ? " text-amber-600 bg-amber-50" : " text-red-500 bg-red-50")} aria-hidden="true">
                        { count == 0 ? <Check /> : <TriangleAlert /> }
                    </div>
                </section>

                <div className="col-span-1 mg:col-span-2 lg:col-span-2 gap-3 ">
                    <section aria-labelledby="tendencia-ventas" className="lg:col-span-2 md:col-span-2 bg-white p-5 md:p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                        <header className="flex items-center justify-between mb-4">
                        <div>
                            <h2 id="tendencia-ventas" className="text-base md:text-lg font-bold text-gray-800">
                            Tendencia de Ventas Semanales (USD)
                            </h2>
                            <p className="text-xs text-gray-400">Comparativa diaria de ingresos</p>
                        </div>
                        <span className="text-xs font-semibold text-gray-500 bg-gray-100 px-2.5 py-1 rounded-lg">
                            Últimos 7 días
                        </span>
                        </header>
                        
                        <div className="h-64 bg-gray-50 border border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center gap-2 text-gray-400">
                            <span className="text-2xl" aria-hidden="true">📊</span>
                            <span className="text-xs font-medium">[ Contenedor para Gráfico de Recharts / Chart.js ]</span>
                        </div>
                    </section>
                </div>

                <div className="grid grid-cols-1 gap-3">

                    <section aria-labelledby="cuentas-cobrar-deudores" className="bg-white p-5 lg:col-span-6 md:p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                        <header className="flex items-center justify-between mb-4">
                        <h2 id="cuentas-cobrar-deudores" className="text-base md:text-lg font-bold text-gray-800">
                            Cuentas por Cobrar (Deudores)
                        </h2>
                        <button type="button" className="cursor-pointer text-xs text-indigo-600 font-bold hover:underline">Ver todos</button>
                        </header>

                        <ul className="space-y-3">
                        <li className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                            <div>
                            <p className="text-sm font-semibold text-gray-800">Juan Pérez</p>
                            <p className="text-xs text-gray-400">30 días de mora</p>
                            </div>
                            <span className="text-sm font-bold text-gray-900">$150.00 USD</span>
                        </li>

                        <li className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                            <div>
                            <p className="text-sm font-semibold text-gray-800">María García</p>
                            <p className="text-xs text-gray-400">15 días de mora</p>
                            </div>
                            <span className="text-sm font-bold text-gray-900">$90.00 USD</span>
                        </li>
                        </ul>
                    </section>
                
                </div>

                <div className="lg:col-span-1">

                    <section aria-labelledby="stock-agotarse" className="bg-white p-5 md:p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
                        <div>
                            <header className="flex items-center justify-between mb-4">
                                <h2 id="stock-agotarse" className="text-base md:text-lg font-bold text-gray-800">
                                Stock por Agotarse
                                </h2>
                                {productsMinimum.length > 0 && (
                                    <span className={"px-2.5 py-0.5 text-xs font-bold rounded-full " + (productsMinimum.length > 3 ? "text-red-700 bg-red-50" : "text-amber-700 bg-amber-50")}>
                                    Urgente
                                    </span>
                                )}
                            </header>

                            {productsMinimum.length > 0 ? (
                                <ul className="space-y-3">
                                    {productsMinimum.map((minimum: productsMinimum) => (
                                        <li key={minimum.id_product_visual} className={"flex items-center justify-between p-3 " + (minimum.cantidad > 3 ? "bg-red-50/50 border border-red-100/80" : "bg-amber-50/50 border border-amber-100/80")}>
                                            <div>
                                                <p className="text-sm font-semibold text-gray-800">{minimum.nombre}</p>
                                                <p className={"text-xs font-medium mt-0.5 " + (minimum.cantidad > 3 ? "text-red-600" : "text-amber-600")}>Quedan {minimum.cantidad} unidades</p>
                                            </div>
                                            <Link to="/inventory/moviments" className={"px-3 py-1 text-xs font-semibold bg-white rounded-lg shadow-2xs " + (minimum.cantidad > 3 ? "text-red-700 border border-red-200 hover:bg-red-50 transition-color" : "text-amber-700 border border-amber-200 hover:bg-amber-50 transition-color")}>
                                                Reponer
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <div className="flex flex-col items-center justify-center gap-2.5 px-4 py-7 text-center bg-green-50 border border-green-100 rounded-xl">
                                    <div className="flex size-11 items-center justify-center rounded-xl bg-green-100 text-green-600" aria-hidden="true">
                                        <Check className="size-5" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-gray-800">Todo en orden</p>
                                        <p className="text-xs text-gray-500 mt-0.5">No hay productos por debajo de su stock mínimo.</p>
                                    </div>
                                </div>
                            )}
                        </div>

                        <Link to="/inventory/list" className="w-full flex items-center-safe justify-center-safe cursor-pointer mt-4 py-2 text-xs font-bold text-gray-600 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors">
                        Ver Todo el Inventario 
                        <ArrowBigRight className="pt-0.5" aria-hidden="true" />
                        </Link>
                    </section>
                </div>

                <section aria-labelledby="ultimas-transacciones" className="bg-white p-5 lg:col-span-1  md:p-6 rounded-2xl border border-gray-100">
                    <header className="flex items-center justify-between mb-4">
                        <h2 id="ultimas-transacciones" className="text-base md:text-lg font-bold text-gray-800">
                            Últimas Transacciones
                        </h2>
                        <button type="button" className="cursor-pointer text-xs text-emerald-600 font-bold hover:underline">Ir a Caja</button>
                    </header>

                    <ul className="space-y-3">
                        <li className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                            <div className="flex items-center gap-3">
                            <span className="text-xs font-bold bg-emerald-100 text-emerald-800 px-2 py-1 rounded-lg">#00154</span>
                            <div>
                                <p className="text-sm font-semibold text-gray-800">Venta de Contado</p>
                                <p className="text-xs text-gray-400">14:32 PM - Pago Móvil</p>
                            </div>
                            </div>
                            <span className="text-sm font-bold text-emerald-600">+$12.50 USD</span>
                        </li>
                    </ul>
                </section>

                <div className="grid grid-cols-1 gap-3">
                    <section aria-labelledby="tasas-cambio" className="bg-white p-5 lg:col-span-6 md:p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                        <header className="flex items-center justify-between mb-4">
                        <h2 id="tasas-cambio" className="text-base md:text-lg font-bold text-gray-800">
                            Tasas de Cambio
                        </h2>
                        <Link to="/currency/rates" className="cursor-pointer text-xs text-green-800 font-bold hover:underline">Ver todos</Link>
                        </header>

                        {rates.length > 0 ? (
                            <ul className="space-y-2">
                                {rates.map((rate: latestRates) => (
                                    <li key={rate.id} className="flex items-center justify-between p-3 bg-gray-100 rounded-xl">
                                        <p className="text-sm font-semibold text-gray-800">Dolar BCV</p>
                                        <time dateTime={rate.fecha} className="text-sm font-bold text-gray-900">{formatOnlyDate(rate.fecha)}</time>
                                        <span className="text-sm font-bold text-gray-900">{rate.promedio} BS</span>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <div className="flex flex-col items-center justify-center gap-2.5 px-4 py-7 text-center bg-gray-50 border border-dashed border-gray-200 rounded-xl">
                                <div className="flex size-11 items-center justify-center rounded-xl bg-white border border-gray-100 text-gray-500" aria-hidden="true">
                                    <Coins className="size-5" />
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-gray-800">No hay tasas disponibles</p>
                                    <p className="text-xs text-gray-500 mt-0.5">Ve a la sección de tasas para actualizarlas.</p>
                                </div>
                                <Link to="/currency/rates" className="mt-1 inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 shadow-2xs transition-colors hover:bg-gray-100">
                                    Ir a tasas
                                    <ArrowBigRight className="size-3.5" aria-hidden="true" />
                                </Link>
                            </div>
                        )}
                    </section>
                
                </div>
                
        
            </div>
        </>
    )
}

export default Dashboard
