import { AxiosError } from "axios";
import type { UseQueryResult } from "@tanstack/react-query";
import type { LatestRate } from "../types/rates";
import { CalendarDays, TrendingUp, Loader } from "lucide-react";
import type { ApiErrorBody } from "../../../types/errorBody";
import { formatDate } from "../helper/formatDate";

interface PropsHeaderRate{
    rateData: UseQueryResult<LatestRate, Error>;
    latest: LatestRate | undefined;
}

function Rate({rateData, latest}: PropsHeaderRate){
    return(
    <>
        {rateData.error ? (
          <div className="bg-red-50 p-4 rounded-2xl border border-red-200 shadow-sm">
            <p className="text-sm text-red-700 font-semibold">Error: <span className="ml-0.5">{rateData.error.message}</span></p>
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
                  {latest?.fecha.slice(0, 10) ?? "-"}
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
    </>
    )
}

export default Rate