export interface RateItem {
	id: string;
	moneda: string;
	fuente: string;
	promedio: number;
	fecha: string;
	actualizada: string;
}

export interface LatestRate {
	id: string;
	moneda: string;
	fuente: string;
	promedio: number;
	fecha: string;
	actualizada: string;
}

export interface RatesPaginationMeta {
	total_items: number;
	total_pages: number;
	current_page: number;
	limit: number;
	page_items_count: number;
}

export interface PaginatedRatesResponse {
	data: RateItem[];
	meta: RatesPaginationMeta;
}

export interface RatesQueryParams {
	page: number;
	limit: number;
	from: string;
	to: string;
	q?: string;
	moneda?: string;
}
