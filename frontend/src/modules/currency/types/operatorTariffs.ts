export interface OperatorTariffItem {
  id: string;
  operadora: string;
  tarifas: unknown;
  ultima_actua: string | null;
}

export interface OperatorTariffPayload {
  operadora: string;
  tarifas: unknown;
}

export interface OperatorTariffUpdatePayload {
  id: string;
  operadora: string;
  tarifas: unknown;
}
