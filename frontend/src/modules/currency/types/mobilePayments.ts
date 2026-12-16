export interface MobilePaymentItem {
  id: string;
  nombre_usuario: string;
  telefono: string;
  cedula_rif: string;
  nombre_banco: string;
  codigo_banco: string | null;
  tipo: string;
}

export interface MobilePaymentFormValues {
  telefono: string;
  cedula_rif: string;
  id_banco: string;
  tipo: string;
  id_user: string;
}

export interface CreateMobilePaymentPayload extends MobilePaymentFormValues {
  id_user: string;
}

export interface UpdateMobilePaymentPayload {
  id: string;
  telefono: string;
  cedula_rif: string;
  id_banco?: string;
  tipo?: string;
  id_user?: string;
}
