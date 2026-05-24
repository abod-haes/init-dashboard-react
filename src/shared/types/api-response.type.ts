export type PaginationMeta = {
  currentPage: number;
  from: number;
  lastPage: number;
  perPage: number;
  to: number;
  total: number;
};

export type ListApiResponse<T> = {
  success?: boolean;
  message?: string;
  data?: T[];
  meta?: PaginationMeta;
};

export type ItemApiResponse<T> = {
  success?: boolean;
  message?: string;
  data?: T;
};

export type MutationApiResponse<T> = {
  success?: boolean;
  message?: string;
  data?: T;
};
