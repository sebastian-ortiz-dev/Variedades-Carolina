import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { Plus } from "lucide-react";
import { useOutletContext } from 'react-router';
import type { UseQueryResult } from "@tanstack/react-query";
import type { userdata } from "../../../types/interfacesUser";
import type { CreateMobilePaymentPayload, MobilePaymentFormValues, MobilePaymentItem, UpdateMobilePaymentPayload } from "../types/mobilePayments";
import type { ApiErrorBody } from "../../../types/errorBody";
import { DeleteMobilePayments, GetMobilePayments, PatchMobilePayments, PostMobilePayments } from "../services/servicesMobilePayments";
import { GetBanks } from "../services/servicesBanks";
import { GetListUsers } from "../../auth/services/userServices";
import { GetPayments } from "../services/servicePaymentType";
import ListMobilePayments from "../components/listMobilePayments";
import FormMobilePayment from "../components/formMobilePayment";
import DeleteCard from "../components/deleteCard";

export default function MobilePaymentsPage() {
  const client = useQueryClient();
  const [isActive, setIsActive] = useState<boolean>(true);
  const [formOpen, setFormOpen] = useState<boolean>(false);
  const [error, setError] = useState<string>()
  const [message, setMessage] = useState<string>()
  const [editing, setEditing] = useState<MobilePaymentItem | null>(null);
  const [deleting, setDeleting] = useState<MobilePaymentItem | null>(null);
  const mobileData = useQuery({queryKey:["mobile-payments", isActive], queryFn: () => GetMobilePayments(isActive)});
  const usersData = useQuery({queryKey:["usersList"], queryFn: GetListUsers});
  const bankData = useQuery({queryKey:["banks"], queryFn: GetBanks});
  const paymentData = useQuery({queryKey:["payments"], queryFn: GetPayments});
  const createPayment = useMutation({ mutationFn: PostMobilePayments});
  const updatePayment = useMutation({ mutationFn: PatchMobilePayments});
  const deletePayment = useMutation({ mutationFn: DeleteMobilePayments});
  const listUser = usersData.data;
  const banks = bankData.data;
  const paymentTypes = paymentData.data;
  const userData = useOutletContext<UseQueryResult<userdata, Error>>();
  const isAble = (userData.data?.rol ?? 'Trabajador') != "Trabajador";

  const timeoutNotification = setTimeout(() => {
    setMessage("");
  }, 25000)

  useEffect(() => {
    if (message == "") return;
    const id = timeoutNotification;
    clearTimeout(id);
  }, [message])

  const openCreate = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (payment: MobilePaymentItem) => {
    setEditing(payment);
    setFormOpen(true);
  };

  const handleSubmit = async (values: MobilePaymentFormValues) => {

    if(!values.id_user){
      setError("No se pudo obtener el usuario.");
      return;
    }

    const createPayload: CreateMobilePaymentPayload = {
      telefono: values.telefono,
      cedula_rif: values.cedula_rif,
      id_banco: values.id_banco,
      tipo: values.tipo,
      id_user: values.id_user,
    };

    try{
      if(editing != null){
        if(!editing.id){
          setError("No se pudo obtener el id del pago movil.");
          return;
        }
        const payload: UpdateMobilePaymentPayload = {id: editing.id, telefono: values.telefono, cedula_rif: values.cedula_rif, id_banco: values.id_banco, tipo: values.tipo, id_user: values.id_user};
        await updatePayment.mutateAsync(payload);
        setEditing(null);
        setMessage(`Pago móvil: ${values.telefono} fue actualizado.`);
      } else{
        await createPayment.mutateAsync(createPayload);
        setMessage(`Pago móvil: ${values.telefono} fue creado exitosamente.`);
      }
      await client.invalidateQueries({queryKey:['mobile-payments']});
      setFormOpen(false);
    }catch(error: any){
      const axiosError = error as AxiosError<ApiErrorBody>;
      const message = axiosError.response?.data?.detail ?? axiosError.response?.data?.message ?? "Ocurrio un error.";
      setError(message);
      setFormOpen(false);
    }
  };

  const handleDeactivate = async () => {
    if(deleting == null){
      setError("No hay un pago móvil al cual desactivar");
      return;
    }

    try{
      await deletePayment.mutateAsync(deleting.id);
      await client.invalidateQueries({queryKey:['mobile-payments']});
      setMessage(`Pago móvil: ${deleting.telefono} fue desactivado.`);
    }catch(error: any){
      const axiosError = error as AxiosError<ApiErrorBody>;
      const message = axiosError.response?.data?.detail ?? axiosError.response?.data?.message ?? "Ocurrio un error.";
      setError(message);
    }
    setDeleting(null);
  };

  return (
    <div className="p-6 bg-[#F7F6F3] min-h-screen text-gray-800">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Pago móvil</h1>
            <p className="text-sm text-gray-500 mt-1">
              Cuentas de pago móvil registradas para cobros.
            </p>
          </div>
          {isAble && 
            <button type="button" onClick={openCreate} className="cursor-pointer inline-flex items-center justify-center gap-2 self-start md:self-auto bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-sm transition-colors">
              <Plus aria-hidden="true" className="w-4 h-4" />
              Nuevo pago móvil
            </button>
          }
        </div>

        {message ? (
          <div role="status" className="bg-green-50 p-4 rounded-2xl border border-green-200 shadow-sm">
            <p className="text-sm text-green-700 font-semibold"><span className="ml-0.5">{message}</span></p>
          </div>
        ) : null}

        {error ? (
          <div role="alert" className="bg-red-50 p-4 rounded-2xl border border-red-200 shadow-sm">
            <p className="text-sm text-red-700 font-semibold">Error: <span className="ml-0.5">{error}</span></p>
          </div>
        ) : null}

        <ListMobilePayments mobileData={mobileData} isActive={isActive} onChangeTab={setIsActive} openEdit={openEdit} setDeleting={setDeleting} isAble={isAble} />
      </div>

      {formOpen ? (
        <FormMobilePayment editing={editing} banks={banks} paymentTypes={paymentTypes} onClose={() => setFormOpen(false)} onSubmit={handleSubmit} listUser={listUser} mutationCreate={createPayment} mutationUpdate={updatePayment} />
      ) : null}

      {deleting ? (
        <DeleteCard movile={deleting} bank={null}  onCancel={() => setDeleting(null)} onConfirm={() => handleDeactivate()} isPending={deletePayment.isPending} />
      ) : null}
    </div>
  );
}
