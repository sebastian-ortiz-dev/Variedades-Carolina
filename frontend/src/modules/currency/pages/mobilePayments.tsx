import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { UseQueryResult } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { useOutletContext } from "react-router";
import { Plus } from "lucide-react";
import type { CreateMobilePaymentPayload, MobilePaymentFormValues, MobilePaymentItem, UpdateMobilePaymentPayload } from "../types/mobilePayments";
import type { userdata } from "../../../types/interfacesUser";
import type { ApiErrorBody } from "../../../types/errorBody";
import { DeleteMobilePayments, GetMobilePayments, PatchMobilePayments, PostMobilePayments } from "../services/servicesMobilePayments";
import { GetBanks } from "../services/servicesBanks";
import { GetListUsers } from "../../auth/services/userServices";
import { GetPayments } from "../services/servicePaymentType";
import ListMobilePayments from "../components/listMobilePayments";
import FormMobilePayment from "../components/formMobilePayment";
import DeactivateMobilePayment from "../components/deactivateMobilePayment";

export default function MobilePaymentsPage() {
  const client = useQueryClient();
  const userData = useOutletContext<UseQueryResult<userdata, Error>>();
  const [isActive, setIsActive] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [error, setError] = useState<string>()
  const [message, setMessage] = useState<string>()
  const [editing, setEditing] = useState<MobilePaymentItem | null>(null);
  const [deleting, setDeleting] = useState<MobilePaymentItem | null>(null);
  const mobileData = useQuery({queryKey:["mobile-payments"], queryFn: GetMobilePayments});
  const usersData = useQuery({queryKey:["usersList"], queryFn: GetListUsers});
  const bankData = useQuery({queryKey:["banks"], queryFn: GetBanks});
  const paymentData = useQuery({queryKey:["payments"], queryFn: GetPayments});
  const createPayment = useMutation({ mutationFn: PostMobilePayments});
  const updatePayment = useMutation({ mutationFn: PatchMobilePayments});
  const deletePayment = useMutation({ mutationFn: DeleteMobilePayments});
  const listUser = usersData.data;
  const banks = bankData.data;
  const paymentTypes = paymentData.data;
  const [user, setUser] = useState(editing ? listUser?.find((type) => type.nombre === editing.nombre_usuario)?.id ?? "" : "");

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
    const idUser = userData.data?.id;

    if(!user){
      setError("No se pudo obtener el usuario.");
      return;
    }

    const createPayload: CreateMobilePaymentPayload = {
      telefono: values.telefono,
      cedula_rif: values.cedula_rif,
      id_banco: values.id_banco,
      tipo: values.tipo,
      id_user: user,
    };

    try{
      if(editing != null){
        const payload: UpdateMobilePaymentPayload = {id: user, telefono: values.telefono, cedula_rif: values.cedula_rif, id_banco: values.id_banco, tipo: values.tipo, id_user: idUser};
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

          <button type="button" onClick={openCreate} className="cursor-pointer inline-flex items-center justify-center gap-2 self-start md:self-auto bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-sm transition-colors">
            <Plus className="w-4 h-4" />
            Nuevo pago móvil
          </button>
        </div>

        {message ? (
          <div className="bg-green-50 p-4 rounded-2xl border border-green-200 shadow-sm">
            <p className="text-sm text-green-700 font-semibold"><span className="ml-0.5">{message}</span></p>
          </div>
        ) : null}

        {error ? (
          <div className="bg-red-50 p-4 rounded-2xl border border-red-200 shadow-sm">
            <p className="text-sm text-red-700 font-semibold">Error: <span className="ml-0.5">{error}</span></p>
          </div>
        ) : null}

        <ListMobilePayments mobileData={mobileData} isActive={isActive} onChangeTab={setIsActive} openEdit={openEdit} setDeleting={setDeleting}/>
      </div>

      {formOpen ? (
        <FormMobilePayment editing={editing} banks={banks} paymentTypes={paymentTypes} onClose={() => setFormOpen(false)} onSubmit={handleSubmit} listUser={listUser} user={user} setUser={setUser} mutationCreate={createPayment} mutationUpdate={updatePayment} />
      ) : null}

      {deleting ? (
        <DeactivateMobilePayment deleting={deleting} onCancel={() => setDeleting(null)} onConfirm={handleDeactivate} isPending={deletePayment.isPending} />
      ) : null}
    </div>
  );
}
