import { useEffect, useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { CalendarDays, ChevronLeft, ChevronRight, Info, RefreshCw, Search, TrendingUp, Loader } from "lucide-react";
import type { RateItem, RatesPaginationMeta } from "../types/rates";
import type { ApiErrorBody } from "../../../types/errorBody";
import { GetLatestRate, PostUpdateRate } from "../services/servicesRates";
import { formatDate } from "../helper/formatDate";

const formatAmount = (value: number) =>
  new Intl.NumberFormat("es-VE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);

const isoDay = (date: Date) => date.toISOString().slice(0, 10).replace("T", " ");

export default function RatesPage() {
  const [error, setError] = useState<string>()
  const [message, setMessage] = useState<string>()
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [from, setFrom] = useState(isoDay(new Date(Date.now() - 30 * 86400000)));
  const [to, setTo] = useState(isoDay(new Date()));
  const [q, setQ] = useState("");
  const rateData = useQuery({queryKey:['latestRate'], queryFn: () => GetLatestRate() })
  const updateRate = useMutation({mutationKey: ['UpdateRate'], mutationFn: PostUpdateRate})
  const latest = rateData.data

  const timeoutNotification = setTimeout(() => {
        setMessage("");
  }, 25000)

  useEffect(() => {
    if (message == "") return;
    const id = timeoutNotification;
    clearTimeout(id);
  }, [message])

  // TODO: reemplazar por GET /currency/rates con los filtros de abajo.
  // El endpoint devuelve 404 cuando no hay registros: tratarlo como lista vacía.
  const rates: RateItem[] = [];

  const meta: RatesPaginationMeta = {
    total_items: 0,
    total_pages: 0,
    current_page: page,
    limit,
    page_items_count: 0,
  };

  const handleRefresh = async () => {
    try{
      const response = await updateRate.mutateAsync()
      if(response.status == 200) setMessage(response.data.detail);
      else if(response.status == 201) setMessage("Balanza creada");
      else setMessage("Balanza actualizada");
    }catch(error: any){
      const message = error as AxiosError<ApiErrorBody>;
      setError(message.response?.data.detail ?? "No se pudo actualizar el balance")
    }
  };

  const handleSearch = () => {
    // TODO: GET /currency/rates con page, limit, from, to y q
    setPage(1);
  };

  return (
    <div className="p-6 bg-[#F7F6F3] min-h-screen text-gray-800">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Tasas de cambio</h1>
            <p className="text-sm text-gray-500 mt-1">
              Tasa oficial del dólar e histórico de actualizaciones.
            </p>
          </div>

          <button type="button" onClick={handleRefresh} className="cursor-pointer inline-flex items-center justify-center gap-2 self-start md:self-auto bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-sm transition-colors">
            <RefreshCw className={"w-4 h-4 " + (updateRate.isPending && "animate-spin")} />
            {updateRate.isPending ? "Actualizando tasa" : "Actualizar tasa"}
          </button>
        </div>

        {rateData.error ? (
          <div className="bg-red-50 p-4 rounded-2xl border border-red-200 shadow-sm">
            <p className="text-sm text-red-700 font-semibold">Error: <span className="ml-0.5">{rateData.error.message}</span></p>
          </div>
        ) : null}

        {error ? (
          <div className="bg-red-50 p-4 rounded-2xl border border-red-200 shadow-sm">
            <p className="text-sm text-red-700 font-semibold">Error: <span className="ml-0.5">{error}</span></p>
          </div>
        ) : null}

        {message ? (
          <div className="bg-green-50 p-4 rounded-2xl border border-green-200 shadow-sm">
            <p className="text-sm text-green-700 font-semibold"><span className="ml-0.5">{message}</span></p>
          </div>
        ) : null}

        <section className="grid gap-4 md:grid-cols-3">
          <div className="md:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-emerald-600">
              <TrendingUp className="w-4 h-4" />
              Tasa oficial
            </div>

            <div className="mt-4 flex items-end gap-3">
              {rateData.isLoading ? (
                <>
                  <span className="text-2xl font-bold text-gray-900">
                    Cargando balance de hoy  
                  </span>
                  <div className="h-6 w-6 rounded-full animate-spin text-gray-800"><Loader /></div>
                </>
              ) : rateData.isError ? (
                <>
                  <span className="text-2xl font-bold text-gray-900">
                    {(rateData.error as AxiosError<ApiErrorBody>).response?.data.detail ?? "No se pudo cargar el balance"}
                  </span>
                </>
              ) : (
                <>
                  <span className="text-4xl font-bold text-gray-900">
                    {latest?.promedio ?? "-"}
                  </span>
                  <span className="text-sm font-semibold text-gray-500 pb-1">
                    {latest?.moneda ?? "USD"}
                  </span>
                </>
              )}
            </div>

            <p className="mt-2 text-xs text-gray-500">
              {latest ? `Fuente: ${latest.fuente}` : "Sin tasa registrada todavía."}
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-gray-500">
              <CalendarDays className="w-4 h-4" />
              Fechas
            </div>

            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-gray-500">Fecha de la tasa</dt>
                <dd className="font-semibold text-gray-800">
                  {formatDate(latest?.fecha ?? "")}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-gray-500">Actualizada</dt>
                <dd className="font-semibold text-gray-800">
                  {formatDate(latest?.actualizada ?? "")}
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="grid gap-3 md:grid-cols-5">
            <label className="flex flex-col gap-1.5 md:col-span-1">
              <span className="text-xs font-semibold text-gray-500">Desde</span>
              <input
                type="date"
                value={from}
                onChange={(event) => setFrom(event.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
              />
            </label>

            <label className="flex flex-col gap-1.5 md:col-span-1">
              <span className="text-xs font-semibold text-gray-500">Hasta</span>
              <input
                type="date"
                value={to}
                onChange={(event) => setTo(event.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
              />
            </label>

            <label className="flex flex-col gap-1.5 md:col-span-1">
              <span className="text-xs font-semibold text-gray-500">Por página</span>
              <select
                value={limit}
                onChange={(event) => setLimit(Number(event.target.value))}
                className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
              >
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
              </select>
            </label>

            <label className="flex flex-col gap-1.5 md:col-span-1">
              <span className="text-xs font-semibold text-gray-500">Buscar</span>
              <input
                type="text"
                value={q}
                onChange={(event) => setQ(event.target.value)}
                placeholder="ID de la tasa"
                className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
              />
            </label>

            <div className="flex items-end md:col-span-1">
              <button
                type="button"
                onClick={handleSearch}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <Search className="w-4 h-4" />
                Buscar
              </button>
            </div>
          </div>

          <p className="mt-3 flex items-center gap-1.5 text-xs text-gray-400">
            <Info className="w-3.5 h-3.5" />
            El rango de fechas y la paginación son obligatorios en el endpoint.
          </p>
        </section>

        <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-left text-xs uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-5 py-3 font-semibold">Moneda</th>
                  <th className="px-5 py-3 font-semibold">Promedio</th>
                  <th className="px-5 py-3 font-semibold">Fuente</th>
                  <th className="px-5 py-3 font-semibold">Fecha</th>
                  <th className="px-5 py-3 font-semibold">Actualizada</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {rates.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-5 py-10 text-center text-sm text-gray-400"
                    >
                      No hay tasas para el rango seleccionado.
                    </td>
                  </tr>
                ) : (
                  rates.map((rate) => (
                    <tr key={rate.id} className="hover:bg-gray-50/60">
                      <td className="px-5 py-3 font-semibold text-gray-800">
                        {rate.moneda}
                      </td>
                      <td className="px-5 py-3 text-gray-800">
                        {formatAmount(rate.promedio)}
                      </td>
                      <td className="px-5 py-3 text-gray-500">{rate.fuente}</td>
                      <td className="px-5 py-3 text-gray-500">
                        {formatDate(rate.fecha)}
                      </td>
                      <td className="px-5 py-3 text-gray-500">
                        {formatDate(rate.actualizada)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 px-5 py-4 border-t border-gray-100 text-sm text-gray-500">
            <span>
              Página {meta.current_page} de {Math.max(meta.total_pages, 1)} ·{" "}
              {meta.total_items} registros
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage(page - 1)}
                className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-1.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="w-4 h-4" />
                Anterior
              </button>

              <button
                type="button"
                disabled={page >= Math.max(meta.total_pages, 1)}
                onClick={() => setPage(page + 1)}
                className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-1.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Siguiente
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
