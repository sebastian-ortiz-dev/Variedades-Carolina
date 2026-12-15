export interface BankItem {
	id: string;
	nombre: string;
	codigo_banco: string | null;
}

export interface BankPayload {
	nombre: string;
	codigo_banco?: string | null;
}

export interface BankUpdate{
	id: string;
	payload: BankPayload;
}