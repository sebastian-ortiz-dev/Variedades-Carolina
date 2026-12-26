import type { FormEvent } from "react";
import { X, LoaderCircle } from "lucide-react";
import type { AxiosResponse } from "axios";
import type { UseMutationResult } from "@tanstack/react-query";
import type { BankItem, BankPayload, BankUpdate } from "../types/banks";

interface PropsFormBank {
  editing: BankItem | null;
  nombre: string;
  codigo: string;
  setNombre: (value: string) => void;
  setCodigo: (value: string) => void;
  onClose: () => void;
  onSubmit: (event: FormEvent) => void;
  mutationCreate: UseMutationResult<AxiosResponse<any, BankPayload, {}, any>, Error, BankPayload, unknown>;
  mutationUpdate: UseMutationResult<AxiosResponse<any, {nombre: string; codigo_banco: string | null | undefined;}, {}, any>, Error, BankUpdate, unknown>;
}

function FormBank({editing, nombre, codigo, setNombre, setCodigo, onClose, onSubmit, mutationCreate, mutationUpdate }: PropsFormBank) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <form
        onSubmit={onSubmit}
        role="dialog"
        aria-modal="true"
        aria-labelledby="bank-form-title"
        className="w-full max-w-md bg-white rounded-2xl border border-gray-100 shadow-xl p-6"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="bank-form-title" className="text-lg font-bold text-gray-900">
              {editing ? "Editar banco" : "Nuevo banco"}
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              {editing ? "Actualiza el nombre o el código del banco." : "Registra un banco para los pagos móviles."}
            </p>
          </div>

          <button type="button" onClick={onClose} aria-label="Cerrar" className="cursor-pointer rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600">
            <X aria-hidden="true" className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-gray-500">
              Nombre
            </span>
            <input type="text" required value={nombre} onChange={(event) => setNombre(event.target.value)} placeholder="Banco de Venezuela" className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"/>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-gray-500">
              Código
            </span>
            <input type="text" value={codigo} onChange={(event) => setCodigo(event.target.value)} placeholder="0102" className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30" />
          </label>
        </div>

        <div className="mt-6 flex items-center justify-end gap-2">
          <button type="button" onClick={onClose} className="cursor-pointer rounded-xl border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
            Cancelar
          </button>

          <button type="submit" disabled={editing ? mutationUpdate.isPending : mutationCreate.isPending} className="cursor-pointer rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors">
            {editing ? (mutationUpdate.isPending ? 
              (<>
                <span className="inline-block h-6 w-6 rounded-full animate-spin mr-2"><LoaderCircle aria-hidden="true" />Guardando cambios..</span>
              </>) : "Guardar cambios") : (mutationCreate.isPending ? 
              (<>
                <span className="inline-block h-6 w-6 rounded-full animate-spin mr-2"><LoaderCircle aria-hidden="true" />Creando..</span>
              </>) : "Crear banco")}
          </button>
        </div>
      </form>
    </div>
  );
}

export default FormBank;
