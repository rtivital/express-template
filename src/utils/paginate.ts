import { env } from '@/env';

export interface PaginationParams {
  page?: number;
  pageSize?: number;
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export async function paginate<Model>(
  { page = 1, pageSize = 10 }: PaginationParams,
  fetchPage: (offset: number, limit: number) => Promise<{ data: Model[]; total: number }>
): Promise<PaginatedResult<Model>> {
  const safePage = Math.max(1, page);
  const safePageSize = Math.max(1, Math.min(pageSize, env.MAX_PAGE_SIZE));
  const { data, total } = await fetchPage((safePage - 1) * safePageSize, safePageSize);

  return {
    data,
    total,
    page: safePage,
    pageSize: safePageSize,
    totalPages: Math.ceil(total / safePageSize),
  };
}
