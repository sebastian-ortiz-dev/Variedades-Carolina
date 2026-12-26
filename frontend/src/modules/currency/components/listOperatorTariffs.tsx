import { Fragment, useState } from "react";
import type { UseQueryResult } from "@tanstack/react-query";
import { ChevronDown, LoaderCircleIcon, Pencil, Signal, Trash2 } from "lucide-react";
import type { OperatorTariffItem } from "../types/operatorTariffs";

interface PropsListOperatorTariffs {
  tariffData: UseQueryResult<OperatorTariffItem[], Error>;
  openEdit: (tariff: OperatorTariffItem) => void;
  setDeleting: (tariff: OperatorTariffItem) => void;
  size: number;
  isAble: boolean;
}

function ListOperatorTariffs({ tariffData, openEdit, setDeleting, size, isAble }: PropsListOperatorTariffs) {
  const tariffs = tariffData.data;
  const [expanded, setExpanded] = useState<string | null>(null);
  const columns = isAble ? 4 : 3;

  const toggle = (id: string) => {
    setExpanded((current) => current === id ? null : id);
  };

  return (
    <section aria-label="Listado de tarifas de operadoras" className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <caption className="sr-only">Tarifas de operadoras registradas</caption>
          <thead className="bg-gray-50 text-left text-xs uppercase tracking-wide text-gray-500">
            <tr>
              <th scope="col" className="px-5 py-3 font-semibold">Operadora</th>
              <th scope="col" className="px-5 py-3 font-semibold">Tarifas</th>
              <th scope="col" className="px-5 py-3 font-semibold">Última actualización</th>
              {isAble && <th scope="col" className="px-5 py-3 font-semibold text-right">Acciones</th>}
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {tariffData.isLoading ? (
              <tr>
                <td colSpan={columns} className="text-center px-5 py-10 text-sm text-gray-400">
                  <span role="status" className="inline-flex">
                    Cargando tarifas de operadoras.
                    <span aria-hidden="true" className="ml-2 animate-spin"><LoaderCircleIcon className="h-5 w-5" /></span>
                  </span>
                </td>
              </tr>
            ) : tariffData.isError ? (
              <tr>
                <td colSpan={columns} className="text-center px-5 py-10 text-sm text-red-500">
                  <span role="alert">Ocurrio un error al tratar de cargar las tarifas de operadoras.</span>
                </td>
              </tr>
            ) : size === 0 ? (
              <tr>
                <td colSpan={columns} className="px-5 py-10 text-center text-sm text-gray-400">
                  <span role="status">No hay tarifas de operadoras registradas.</span>
                </td>
              </tr>
            ) : (
              tariffs?.map((tariff) => {
                const entries = Object.entries(tariff.tarifas as Record<string, number>) ?? [];
                const isExpanded = expanded === tariff.id;

                return (
                  <Fragment key={tariff.id}>
                    <tr className={`hover:bg-gray-50/60 ${isExpanded ? "bg-gray-50/60" : ""}`}>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <div aria-hidden="true" className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                            <Signal className="w-4 h-4" />
                          </div>
                          <span className="font-semibold text-gray-800">
                            {tariff.operadora}
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-3">
                        <button type="button" aria-expanded={isExpanded} aria-controls={`tariff-details-${tariff.id}`} aria-label={`Ver tarifas de ${tariff.operadora}`} onClick={() => toggle(tariff.id)} className="cursor-pointer inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
                          <span>{entries.length === 1 ? "1 tarifa" : `${entries.length} tarifas`}</span>
                          <ChevronDown aria-hidden="true" className={`w-3.5 h-3.5 transition-transform ${isExpanded ? "rotate-180" : ""}`} />
                        </button>
                      </td>
                      <td className="px-5 py-3 text-gray-500">
                        {tariff.ultima_actua ? new Date(tariff.ultima_actua).toLocaleString("es-VE") : "—"}
                      </td>
                      {isAble && 
                        <td className="px-5 py-3">
                          <div className="flex items-center justify-end gap-2">
                            <button type="button" onClick={() => openEdit(tariff)} aria-label={`Editar ${tariff.operadora}`} className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
                              <Pencil aria-hidden="true" className="w-3.5 h-3.5" />
                              Editar
                            </button>

                            <button type="button" onClick={() => setDeleting(tariff)} aria-label={`Eliminar ${tariff.operadora}`} className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 transition-colors">
                              <Trash2 aria-hidden="true" className="w-3.5 h-3.5" />
                              Eliminar
                            </button>
                          </div>
                        </td>
                      }
                    </tr>

                    {isExpanded ? (
                      <tr id={`tariff-details-${tariff.id}`}>
                        <td colSpan={columns} className="bg-gray-50/70 px-5 py-4">
                          {entries.length === 0 ? (
                            <p className="text-sm text-gray-400">Esta operadora no tiene tarifas registradas.</p>
                          ) : (
                            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
                              <table className="w-full text-sm">
                                <caption className="sr-only">Tarifas de {tariff.operadora}</caption>
                                <thead className="bg-gray-50 text-left text-xs uppercase tracking-wide text-gray-500">
                                  <tr>
                                    <th scope="col" className="px-4 py-2 font-semibold">Tarifa</th>
                                    <th scope="col" className="px-4 py-2 font-semibold">Valor</th>
                                  </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100">
                                  {entries.map(([key, value]) => (
                                    <tr key={key}>
                                      <td className="px-4 py-2 font-semibold text-gray-700 align-top w-1/3">{key}</td>
                                      <td className="px-4 py-2 text-gray-600 align-top">
                                        {typeof value === "object" && value !== null ? (
                                          <pre className="whitespace-pre-wrap break-all rounded-lg border border-gray-200 bg-gray-50 p-2 text-xs">{JSON.stringify(value, null, 2)}</pre>
                                        ) : (
                                          String(value ?? "—")
                                        )}
                                      </td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          )}
                        </td>
                      </tr>
                    ) : null}
                  </Fragment>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default ListOperatorTariffs;
