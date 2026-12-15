import type { BankItem } from "../types/banks";
import type { AxiosResponse } from "axios";
import type { UseMutationResult } from "@tanstack/react-query";
import { LoaderCircle } from "lucide-react";

interface PropsDeleteBank {
  deleting: BankItem;
  onCancel: () => void;
  onDelete: () => void;
  deleteBank: UseMutationResult<AxiosResponse<any, any, {}, any>, Error, string, unknown>
}

function DeleteBankCard({ deleting, onCancel, onDelete, deleteBank }: PropsDeleteBank) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-sm bg-white rounded-2xl border border-gray-100 shadow-xl p-6">
        <h2 className="text-lg font-bold text-gray-900">Eliminar banco</h2>
        <p className="text-sm text-gray-500 mt-2">
          ¿Seguro que quieres eliminar{" "}
          <span className="font-semibold text-gray-800">
            {deleting.nombre}
          </span>
          ?
        </p>

        <div className="mt-6 flex items-center justify-end gap-2">
          <button type="button" onClick={onCancel} className="cursor-pointer rounded-xl border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors" >
            Cancelar
          </button>

          <button type="button" onClick={onDelete} className="cursor-pointer rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 transition-colors">
            {deleteBank.isPending ? (
            <>
              <div className="h-6 w-6 rounded-full animate-spin mr-2"><LoaderCircle />Eliminando..</div>
            </>) : ("Eliminar")}
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteBankCard;
