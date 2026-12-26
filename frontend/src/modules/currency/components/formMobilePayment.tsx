import { useState } from "react";
import type { FormEvent } from "react";
import { LoaderCircle, X } from "lucide-react";
import type { AxiosResponse } from "axios";
import type { UseMutationResult } from "@tanstack/react-query";
import type { UserListResponse } from "../../auth/types/interfaces";
import type { BankItem } from "../types/banks";
import type { PaymentTypeItem } from "../types/paymentTypes";
import type { CreateMobilePaymentPayload, MobilePaymentFormValues, MobilePaymentItem, UpdateMobilePaymentPayload } from "../types/mobilePayments";

interface PropsFormMobilePayment {
  editing: MobilePaymentItem | null;
  banks: BankItem[] | undefined;
  paymentTypes: PaymentTypeItem[] | undefined;
  onClose: () => void;
  onSubmit: (values: MobilePaymentFormValues) => void;
  listUser: UserListResponse[] | undefined;
  mutationCreate: UseMutationResult<AxiosResponse<any>, Error, CreateMobilePaymentPayload, unknown>;
  mutationUpdate: UseMutationResult<AxiosResponse<any>, Error, UpdateMobilePaymentPayload, unknown>;
}

function FormMobilePayment({ editing, banks, paymentTypes, onClose, onSubmit, listUser, mutationCreate, mutationUpdate }: PropsFormMobilePayment) {
  const [telefono, setTelefono] = useState(editing?.telefono ?? "");
  const [cedulaRif, setCedulaRif] = useState(editing?.cedula_rif ?? "");
  const [idBanco, setIdBanco] = useState(editing ? banks?.find((bank) => bank.nombre === editing.nombre_banco)?.id ?? "" : "");
  const [tipo, setTipo] = useState(editing ? paymentTypes?.find((type) => type.nombre === editing.tipo)?.id ?? "" : "");
  const [user, setUser] = useState(editing ? listUser?.find((type) => type.nombre === editing.nombre_usuario)?.id ?? "" : "");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!telefono || !cedulaRif || !idBanco || !tipo) return;
    onSubmit({ telefono, cedula_rif: cedulaRif, id_banco: idBanco, tipo, id_user: user });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <form onSubmit={handleSubmit} role="dialog" aria-modal="true" aria-labelledby="mobile-payment-form-title" className="w-full max-w-md bg-white rounded-2xl border border-gray-100 shadow-xl p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="mobile-payment-form-title" className="text-lg font-bold text-gray-900">
              {editing ? "Editar pago móvil" : "Nuevo pago móvil"}
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              {editing
                ? "Actualiza los datos de la cuenta de pago móvil."
                : "Registra una cuenta de pago móvil."}
            </p>
          </div>

          <button type="button" onClick={onClose} aria-label="Cerrar" className="cursor-pointer rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600">
            <X aria-hidden="true" className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-gray-500">Teléfono</span>
            <input type="text" required value={telefono} onChange={(event) => setTelefono(event.target.value)} placeholder="04141234567" className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30" />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-gray-500">Cédula / RIF</span>
            <input type="text" required value={cedulaRif} onChange={(event) => setCedulaRif(event.target.value)} placeholder="V-12345678" className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30" />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-gray-500">Usuarios</span>
            <select required value={user} onChange={(event) => setUser(event.target.value)} className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/30">
              <option value="" disabled>Selecciona un Usuario</option>
              {listUser?.map((user) => (
                <option key={user.id} value={user.id}>{user.nombre} Correo:{user.correo}</option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-gray-500">Banco</span>
            <select required value={idBanco} onChange={(event) => setIdBanco(event.target.value)} className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/30">
              <option value="" disabled>Selecciona un banco</option>
              {banks?.map((bank) => (
                <option key={bank.id} value={bank.id}>{bank.nombre}</option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-gray-500">Tipo de pago</span>
            <select required value={tipo} onChange={(event) => setTipo(event.target.value)} className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/30">
              <option value="" disabled>Selecciona un tipo</option>
              {paymentTypes?.map((paymentType) => (
                <option key={paymentType.id} value={paymentType.id}>{paymentType.nombre}</option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-6 flex items-center justify-end gap-2">
          <button type="button" onClick={onClose} className="cursor-pointer rounded-xl border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
            Cancelar
          </button>

          <button type="submit" disabled={editing ? mutationUpdate.isPending : mutationCreate.isPending} className="flex cursor-pointer rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors disabled:opacity-60">
            {editing ? (mutationUpdate.isPending ? 
              (<>
                <span>Guardando cambios..</span>
                <span aria-hidden="true" className="h-6 w-6 rounded-full animate-spin ml-1.5"><LoaderCircle /></span>
              </>) : "Guardar cambios") : (mutationCreate.isPending ? 
              (<>
                <span>Creando</span>
                <span aria-hidden="true" className="h-6 w-6 rounded-full animate-spin ml-1.5"><LoaderCircle /></span>
              </>) : "Crear pago móvil")}
          </button>
        </div>
      </form>
    </div>
  );
}

export default FormMobilePayment;
