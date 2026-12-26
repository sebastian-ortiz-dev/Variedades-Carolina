import type { UseQueryResult } from "@tanstack/react-query";
import { Landmark, LoaderCircleIcon, Pencil, Trash2 } from "lucide-react";
import type { BankItem } from "../types/banks";

interface PropsListBanks {
  bankData: UseQueryResult<BankItem[], Error>;
  openEdit: (bank: BankItem) => void;
  setDeleting: (bank: BankItem) => void;
  size: number;
  isAble: boolean;
}

function ListBanks({ bankData, openEdit, setDeleting, size, isAble }: PropsListBanks) {
  const banks = bankData.data;
  const columns = isAble ? 3 : 2;

  return (
    <section aria-label="Listado de bancos" className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <caption className="sr-only">Bancos registrados</caption>
          <thead className="bg-gray-50 text-left text-xs uppercase tracking-wide text-gray-500">
            <tr>
              <th scope="col" className="px-5 py-3 font-semibold">Banco</th>
              <th scope="col" className="px-5 py-3 font-semibold">Código</th>
              {isAble && <th scope="col" className="px-5 py-3 font-semibold text-right">Acciones</th> }
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {bankData.isLoading ? (
              <tr>
                <td colSpan={columns} className="text-center px-5 py-10 text-sm text-gray-400">
                  <span role="status" className="inline-flex">
                    Cargando bancos.
                    <span aria-hidden="true" className="ml-2 animate-spin"><LoaderCircleIcon className="h-5 w-5" /></span>
                  </span>
                </td>
              </tr>
            ) : bankData.isError ? (
              <tr>
                <td colSpan={columns} className="text-center px-5 py-10 text-sm text-red-500">
                  <span role="alert">Ocurrio un error al tratar de cargar los bancos.</span>
                </td>
              </tr>
            ) : size === 0 ? (
              <tr>
                <td colSpan={columns} className="px-5 py-10 text-center text-sm text-gray-400">
                  <span role="status">No hay bancos registrados.</span>
                </td>
              </tr>
            ) : (
              banks?.map((bank) => (
                <tr key={bank.id} className="hover:bg-gray-50/60">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div aria-hidden="true" className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                        <Landmark className="w-4 h-4" />
                      </div>
                      <span className="font-semibold text-gray-800">
                        {bank.nombre}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-gray-500">
                    {bank.codigo_banco || "—"}
                  </td>
                  { isAble && 
                    <td className="px-5 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <button type="button" onClick={() => openEdit(bank)} aria-label={`Editar ${bank.nombre}`} className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
                          <Pencil aria-hidden="true" className="w-3.5 h-3.5" />
                          Editar
                        </button>

                        <button type="button" onClick={() => setDeleting(bank)} aria-label={`Eliminar ${bank.nombre}`} className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 transition-colors">
                          <Trash2 aria-hidden="true" className="w-3.5 h-3.5" />
                          Eliminar
                        </button>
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

export default ListBanks;
