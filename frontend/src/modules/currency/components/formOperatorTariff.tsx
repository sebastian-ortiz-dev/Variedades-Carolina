import { useState, type FormEvent } from "react";
import { X, LoaderCircle } from "lucide-react";
import type { AxiosResponse } from "axios";
import type { UseMutationResult } from "@tanstack/react-query";
import type { OperatorTariffItem, OperatorTariffPayload, OperatorTariffUpdatePayload } from "../types/operatorTariffs";

interface PropsFormOperatorTariff {
  editing: OperatorTariffItem | null;
  operadora: string;
  tarifas: string;
  setOperadora: (value: string) => void;
  setTarifas: (value: string) => void;
  onClose: () => void;
  onSubmit: (event: FormEvent) => void;
  mutationCreate: UseMutationResult<AxiosResponse<any, OperatorTariffPayload, {}, any>, Error, OperatorTariffPayload, unknown>;
  mutationUpdate: UseMutationResult<AxiosResponse<any, {operadora: string; tarifas: unknown;}, {}, any>, Error, OperatorTariffUpdatePayload, unknown>;
}

function FormOperatorTariff({ editing, operadora, tarifas, setOperadora, setTarifas, onClose, onSubmit, mutationCreate, mutationUpdate }: PropsFormOperatorTariff) {
  const [amount, setAmount] = useState<number>(editing ? tarifas.length : 1);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <form onSubmit={onSubmit} role="dialog" aria-modal="true" aria-labelledby="operator-tariff-form-title" className="w-full max-w-md bg-white rounded-2xl border border-gray-100 shadow-xl p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="operator-tariff-form-title" className="text-lg font-bold text-gray-900">
              {editing ? "Editar tarifas" : "Nueva operadora"}
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              {editing ? "Actualiza las tarifas de la operadora." : "Registra una operadora con sus tarifas."}
            </p>
          </div>

          <button type="button" onClick={onClose} aria-label="Cerrar" className="cursor-pointer rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600">
            <X aria-hidden="true" className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-gray-500">Operadora</span>
            <input type="text" required value={operadora} onChange={(event) => setOperadora(event.target.value)} placeholder="Ej: Movistar" className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 disabled:bg-gray-50 disabled:text-gray-400" />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-gray-500">Tarifas (JSON)</span>
            <textarea required rows={6} value={tarifas} onChange={(event) => setTarifas(event.target.value)} placeholder='{"ejemplo": 0.5}' className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 font-mono placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30" />
          </label>
        </div>

        <div className="mt-6 flex items-center justify-end gap-2">
          <button type="button" onClick={onClose} className="cursor-pointer rounded-xl border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
            Cancelar
          </button>

          <button type="submit" disabled={editing ? mutationUpdate.isPending : mutationCreate.isPending} className="flex cursor-pointer rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors disabled:opacity-60">
            {editing ? (mutationUpdate.isPending ? (
              <>
                <span>Guardando cambios..</span>
                <span aria-hidden="true" className="h-6 w-6 rounded-full animate-spin ml-1.5"><LoaderCircle /></span>
              </>
            ) : "Guardar cambios") : (mutationCreate.isPending ? (
              <>
                <span>Creando</span>
                <span aria-hidden="true" className="h-6 w-6 rounded-full animate-spin ml-1.5"><LoaderCircle /></span>
              </>
            ) : "Crear operadora")}
          </button>
        </div>
      </form>
    </div>
  );
}

export default FormOperatorTariff;
