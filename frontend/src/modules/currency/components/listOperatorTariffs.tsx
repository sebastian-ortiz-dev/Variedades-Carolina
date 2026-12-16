import { Fragment, useState } from "react";
import type { UseQueryResult } from "@tanstack/react-query";
import { ChevronDown, LoaderCircleIcon, Pencil, Signal, Trash2 } from "lucide-react";
import type { OperatorTariffItem } from "../types/operatorTariffs";
import { formatDate } from "../helper/formatDate";

interface PropsListOperatorTariffs {
  tariffData: UseQueryResult<OperatorTariffItem[], Error>;
  openEdit: (tariff: OperatorTariffItem) => void;
  setDeleting: (tariff: OperatorTariffItem) => void;
  size: number;
}

function getTariffEntries(tarifas: unknown): [string, unknown][] {
  if (tarifas == null) return [];
  if (Array.isArray(tarifas)) return tarifas.map((value, index) => [String(index + 1), value]);
  if (typeof tarifas === "object") return Object.entries(tarifas as Record<string, unknown>);
  return [["Valor", tarifas]];
}

function ListOperatorTariffs({ tariffData, openEdit, setDeleting, size }: PropsListOperatorTariffs) {
  const tariffs = tariffData.data;
  const [expanded, setExpanded] = useState<string | null>(null);

  const toggle = (operadora: string) => {
    setExpanded((current) => current === operadora ? null : operadora);
  };

  return (
    <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-left text-xs uppercase tracking-wide text-gray-500">
            <tr>
              <th className="px-5 py-3 font-semibold">Operadora</th>
              <th className="px-5 py-3 font-semibold">Tarifas</th>
              <th className="px-5 py-3 font-semibold">Última actualización</th>
              <th className="px-5 py-3 font-semibold text-right">Acciones</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {tariffData.isLoading ? (
              <tr>
                <td colSpan={4} className="text-center px-5 py-10 text-sm text-gray-400">
                  <div className="inline-flex">
                    Cargando tarifas de operadoras.
                    <div className="ml-2 animate-spin"><LoaderCircleIcon className="h-5 w-5" /></div>
                  </div>
                </td>
              </tr>
            ) : tariffData.isError ? (
              <tr>
                <td colSpan={4} className="text-center px-5 py-10 text-sm text-red-500">
                  Ocurrio un error al tratar de cargar las tarifas de operadoras.
                </td>
              </tr>
            ) : size === 0 ? (
              <tr>
                <td colSpan={4} className="px-5 py-10 text-center text-sm text-gray-400">
                  No hay tarifas de operadoras registradas.
                </td>
              </tr>
            ) : (
              tariffs?.map((tariff) => {
                const entries = getTariffEntries(tariff.tarifas);
                const isExpanded = expanded === tariff.operadora;

                return (
                  <Fragment key={tariff.operadora}>
                    <tr className={`cursor-pointer hover:bg-gray-50/60 ${isExpanded ? "bg-gray-50/60" : ""}`} onClick={() => toggle(tariff.operadora)}>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                            <Signal className="w-4 h-4" />
                          </div>
                          <span className="font-semibold text-gray-800">
                            {tariff.operadora}
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-3">
                        <button type="button" aria-expanded={isExpanded} aria-label={`Ver tarifas de ${tariff.operadora}`} onClick={(event) => { event.stopPropagation(); toggle(tariff.operadora); }} className="cursor-pointer inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
                          <span>{entries.length === 1 ? "1 tarifa" : `${entries.length} tarifas`}</span>
                          <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isExpanded ? "rotate-180" : ""}`} />
                        </button>
                      </td>
                      <td className="px-5 py-3 text-gray-500">
                        {formatDate(tariff.ultima_actua)}
                      </td>
                      <td className="px-5 py-3">
                        <div className="flex items-center justify-end gap-2">
                          <button type="button" onClick={(event) => { event.stopPropagation(); openEdit(tariff); }} aria-label={`Editar ${tariff.operadora}`} className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
                            <Pencil className="w-3.5 h-3.5" />
                            Editar
                          </button>

                          <button type="button" onClick={(event) => { event.stopPropagation(); setDeleting(tariff); }} aria-label={`Eliminar ${tariff.operadora}`} className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 transition-colors">
                            <Trash2 className="w-3.5 h-3.5" />
                            Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>

                    {isExpanded ? (
                      <tr>
                        <td colSpan={4} className="bg-gray-50/70 px-5 py-4">
                          {entries.length === 0 ? (
                            <p className="text-sm text-gray-400">Esta operadora no tiene tarifas registradas.</p>
                          ) : (
                            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
                              <table className="w-full text-sm">
                                <thead className="bg-gray-50 text-left text-xs uppercase tracking-wide text-gray-500">
                                  <tr>
                                    <th className="px-4 py-2 font-semibold">Tarifa</th>
                                    <th className="px-4 py-2 font-semibold">Valor</th>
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
