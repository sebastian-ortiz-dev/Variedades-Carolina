export interface OperatorTariffItem {
  operadora: string;
  tarifas: unknown;
  ultima_actua: string;
}

export interface OperatorTariffPayload {
  operadora: string;
  tarifas: unknown;
}

export interface OperatorTariffUpdatePayload {
  operadora: string;
  tarifas: unknown;
}
