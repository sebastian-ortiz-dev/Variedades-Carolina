import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight, Info, Search, LoaderCircleIcon } from "lucide-react";
import { GetRates} from "../services/servicesRates";
import type { RatesQueryParams, LatestRate } from "../types/rates";
import { formatDate, formatOnlyDate } from "../helper/formatDate";

interface propsHistorial{
    latest: LatestRate | undefined;
}

function HistorialRates({latest}: propsHistorial){
    const queryClient = useQueryClient();
    const [page, setPage] = useState(1);
    const [from, setFrom] = useState(formatOnlyDate(new Date().toISOString()));
    const [to, _] = useState(formatOnlyDate(new Date().toISOString()));
    const [payload, setPayload] = useState<RatesQueryParams>({page: page, limit: 10, from: from, to: to, q: ""});
    const listRatesData = useQuery({queryKey:['listRates', page], queryFn: () => GetRates(payload)});
    const rates = listRatesData.data;

    const changePaylod = (key: keyof RatesQueryParams, value: number | string) => {
        setPayload((prev: RatesQueryParams) => ({
          ...prev,
          [key]: value,
        }));
    }
    
    useEffect(() => {
        changePaylod("page", page);
    }, [page])

    useEffect(() => {
        setFrom(formatOnlyDate(latest?.fecha ?? new Date().toISOString()));
        changePaylod("from", (formatOnlyDate(latest?.fecha ?? new Date().toISOString())));
    }, [latest])

    const handleSearch = () => {
        setPage(1);
        queryClient.invalidateQueries({queryKey:['listRates']});
    };

    return(
        <>
            <form onSubmit={(event) => { event.preventDefault(); handleSearch(); }} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="grid gap-3 md:grid-cols-5">
                <label className="flex flex-col gap-1.5 md:col-span-1">
                <span className="text-xs font-semibold text-gray-500">Desde</span>
                <input
                    type="date"
                    value={payload.from}
                    onChange={(event) => changePaylod("from", event.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                />
                </label>

                <label className="flex flex-col gap-1.5 md:col-span-1">
                <span className="text-xs font-semibold text-gray-500">Hasta</span>
                <input
                    type="date"
                    value={payload.to}
                    onChange={(event) => changePaylod("to", event.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                />
                </label>

                <label className="flex flex-col gap-1.5 md:col-span-1">
                <span className="text-xs font-semibold text-gray-500">Por página</span>
                <select value={10} onChange={(event) => changePaylod("limit", Number(event.target.value))} className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/30">
                    <option value={10}>10</option>
                    <option value={25}>25</option>
                    <option value={50}>50</option>
                </select>
                </label>

                <label className="flex flex-col gap-1.5 md:col-span-1">
                <span className="text-xs font-semibold text-gray-500">Buscar</span>
                <input type="text" onChange={(event) => changePaylod("q", event.target.value)} placeholder="ID de la tasa" className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"/>
                </label>

                <div className="flex items-end md:col-span-1">
                <button type="submit" className="cursor-pointer inline-flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
                    <Search aria-hidden="true" className="w-4 h-4" />
                    Buscar
                </button>
                </div>
            </div>

            <p className="mt-3 flex items-center gap-1.5 text-xs text-gray-400">
                <Info aria-hidden="true" className="w-3.5 h-3.5" />
                El rango de fechas y la paginación son obligatorios en el listado.
            </p>
            </form>

            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                <caption className="sr-only">Historial de tasas de cambio</caption>
                <thead className="bg-gray-50 text-left text-xs uppercase tracking-wide text-gray-500">
                    <tr>
                    <th scope="col" className="px-5 py-3 font-semibold">Moneda</th>
                    <th scope="col" className="px-5 py-3 font-semibold">Promedio</th>
                    <th scope="col" className="px-5 py-3 font-semibold">Fuente</th>
                    <th scope="col" className="px-5 py-3 font-semibold">Fecha</th>
                    <th scope="col" className="px-5 py-3 font-semibold">Actualizada</th>
                    </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                    {listRatesData.isLoading ? (
                    <tr>
                        <td colSpan={5} className="text-center px-5 py-10 text-sm text-gray-400">
                        <span role="status" className="inline-flex">
                            Cargando historial de tasas.
                            <span aria-hidden="true" className="ml-2 animate-spin"><LoaderCircleIcon className="h-5 w-5"/></span>
                        </span>
                        </td>
                    </tr>
                    ) : listRatesData.isError ? (
                    <tr>
                        <td colSpan={5} className="text-center px-5 py-10 text-sm text-red-500">
                        <span role="alert">Ocurrio un error al tratar de cargar el historial.</span>
                        </td>
                    </tr>
                    ) : rates?.data.length == 0 ? (
                    <tr>
                        <td colSpan={5} className="px-5 py-10 text-center text-sm text-gray-400">
                        <span role="status">No hay tasas para el rango seleccionado.</span>
                        </td>
                    </tr>
                    ) : (
                    rates?.data.map((rate) => (
                        <tr key={rate.id} className="hover:bg-gray-50/60">
                        <td className="px-5 py-3 font-semibold text-gray-800">
                            {rate.moneda}
                        </td>
                        <td className="px-5 py-3 text-gray-800">
                            {rate.promedio}
                        </td>
                        <td className="px-5 py-3 text-gray-500">{rate.fuente}</td>
                        <td className="px-5 py-3 text-gray-500">
                            {formatOnlyDate(rate.fecha)}
                        </td>
                        <td className="px-5 py-3 text-gray-500">
                            {formatDate(rate.actualizada) ?? "-"}
                        </td>
                        </tr>
                    ))
                    )}
                </tbody>
                </table>
            </div>

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 px-5 py-4 border-t border-gray-100 text-sm text-gray-500">
                <span>
                Página {rates?.meta.current_page} de {Math.max(rates?.meta.total_pages ?? 0, 1)} ·{" "}
                {rates?.meta.total_items} registros
                </span>

                <nav aria-label="Paginación del historial" className="flex items-center gap-2">
                <button type="button" disabled={page <= 1} onClick={() => setPage(page - 1)} className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-1.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40">
                    <ChevronLeft aria-hidden="true" className="w-4 h-4" />
                    Anterior
                </button>

                <button type="button" disabled={page >= Math.max(rates?.meta.total_pages ?? 0, 1)} onClick={() => setPage(page + 1)} className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-1.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40">
                    Siguiente
                    <ChevronRight aria-hidden="true" className="w-4 h-4" />
                </button>
                </nav>
            </div>
            </section>
        </>
    )
}

export default HistorialRates;