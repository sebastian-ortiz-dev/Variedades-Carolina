import { LoaderCircleIcon, Pencil, Smartphone, Trash2 } from "lucide-react";
import type { MobilePaymentItem } from "../types/mobilePayments";

interface MobilePaymentsState {
  data?: MobilePaymentItem[];
  isLoading: boolean;
  isError: boolean;
}

interface PropsListMobilePayments {
  mobileData: MobilePaymentsState;
  isActive: boolean;
  onChangeTab: (isActive: boolean) => void;
  openEdit: (payment: MobilePaymentItem) => void;
  setDeleting: (payment: MobilePaymentItem) => void;
  isAble: boolean;
}

function ListMobilePayments({mobileData, isActive, onChangeTab, openEdit, setDeleting, isAble }: PropsListMobilePayments) {
  const payments = mobileData.data;
  const size = payments?.length ?? 0;
  const columns = isAble ? 6 : 5;

  return (
    <section aria-label="Listado de pagos móviles" className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div role="group" aria-label="Estado de los pagos móviles" className="flex items-center gap-2 border-b border-gray-100 px-5 pt-4">
        <button type="button" onClick={() => onChangeTab(true)} aria-pressed={isActive} className={`cursor-pointer px-4 py-2 text-sm font-semibold border-b-2 -mb-px transition-colors ${isActive ? "border-emerald-600 text-emerald-600" : "border-transparent text-gray-500 hover:text-gray-700"}`}>
          Activos
        </button>
        <button type="button" onClick={() => onChangeTab(false)} aria-pressed={!isActive} className={`cursor-pointer px-4 py-2 text-sm font-semibold border-b-2 -mb-px transition-colors ${!isActive ? "border-emerald-600 text-emerald-600" : "border-transparent text-gray-500 hover:text-gray-700"}`}>
          Inactivos
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <caption className="sr-only">{isActive ? "Pagos móviles activos" : "Pagos móviles inactivos"}</caption>
          <thead className="bg-gray-50 text-left text-xs uppercase tracking-wide text-gray-500">
            <tr>
              <th scope="col" className="px-5 py-3 font-semibold">Usuario</th>
              <th scope="col" className="px-5 py-3 font-semibold">Teléfono</th>
              <th scope="col" className="px-5 py-3 font-semibold">Cédula / RIF</th>
              <th scope="col" className="px-5 py-3 font-semibold">Banco</th>
              <th scope="col" className="px-5 py-3 font-semibold">Tipo</th>
              {isAble && <th scope="col" className="px-5 py-3 font-semibold text-right">Acciones</th> }
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {mobileData.isLoading ? (
              <tr>
                <td colSpan={columns} className="text-center px-5 py-10 text-sm text-gray-400">
                  <span role="status" className="inline-flex">
                    Cargando pagos móviles.
                    <span aria-hidden="true" className="ml-2 animate-spin"><LoaderCircleIcon className="h-5 w-5" /></span>
                  </span>
                </td>
              </tr>
            ) : mobileData.isError ? (
              <tr>
                <td colSpan={columns} className="text-center px-5 py-10 text-sm text-red-500">
                  <span role="alert">Ocurrio un error al tratar de cargar los pagos móviles.</span>
                </td>
              </tr>
            ) : size === 0 ? (
              <tr>
                <td colSpan={columns} className="px-5 py-10 text-center text-sm text-gray-400">
                  <span role="status">
                    {isActive
                      ? "No hay pagos móviles activos."
                      : "No hay pagos móviles inactivos."}
                  </span>
                </td>
              </tr>
            ) : (
              payments?.map((payment) => (
                <tr key={payment.id} className="hover:bg-gray-50/60">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div aria-hidden="true" className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                        <Smartphone className="w-4 h-4" />
                      </div>
                      <span className="font-semibold text-gray-800">
                        {payment.nombre_usuario}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-gray-800">
                    {payment.telefono}
                  </td>
                  <td className="px-5 py-3 text-gray-500">
                    {payment.cedula_rif}
                  </td>
                  <td className="px-5 py-3 text-gray-500">
                    {payment.nombre_banco}
                    {payment.codigo_banco ? ` (${payment.codigo_banco})` : ""}
                  </td>
                  <td className="px-5 py-3 text-gray-500">
                    {payment.tipo}
                  </td>
                  {isAble && 
                    <td className="px-5 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <button type="button" onClick={() => openEdit(payment)} aria-label={`Editar pago móvil de ${payment.nombre_usuario}`} className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
                          <Pencil aria-hidden="true" className="w-3.5 h-3.5" />
                          Editar
                        </button>

                        {isActive ? (
                          <button type="button" onClick={() => setDeleting(payment)} aria-label={`Desactivar pago móvil de ${payment.nombre_usuario}`} className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 transition-colors">
                            <Trash2 aria-hidden="true" className="w-3.5 h-3.5" />
                            Desactivar
                          </button>
                        ) : null}
                      </div>
                    </td>
                  }
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default ListMobilePayments;
