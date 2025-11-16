import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  type InfiniteData,
  type Query,
  type UseInfiniteQueryOptions,
  type UseMutationOptions,
  type UseQueryOptions,
} from "@tanstack/react-query";
import { request, type TRequestOptions } from "@core/api/request";
import { queryClient } from "@core/api/query-client";

import type { TApiResponse } from "@core/api/types";

type TCreateCrudService<T extends Record<string, unknown>, B> = {
  queryKeys: string[];
  url: string;
  factory?: {
    query?: {
      tanstackOptions?: Partial<UseQueryOptions<TApiResponse<T>>>;
      requestOptions?: TRequestOptions;
    };
    infiniteQuery?: {
      tanstackOptions?: Partial<
        UseInfiniteQueryOptions<
          TApiResponse<T>,
          Error,
          InfiniteData<TApiResponse<T>>,
          readonly unknown[],
          unknown
        >
      >;
      requestOptions?: TRequestOptions;
    };
    queryOne?: {
      tanstackOptions?: Partial<UseQueryOptions<T>>;
      requestOptions?: TRequestOptions;
    };
    create?: {
      tanstackOptions?: Partial<UseMutationOptions<T, Error, B, unknown>>;
      requestOptions?: TRequestOptions;
    };
    update?: {
      tanstackOptions?: Partial<
        UseMutationOptions<
          T,
          Error,
          Partial<Omit<B, "id">> & { id: number | string },
          unknown
        >
      >;
      requestOptions?: TRequestOptions;
    };
    delete?: {
      tanstackOptions?: Partial<
        UseMutationOptions<T, Error, { id: number | string }, unknown>
      >;
      requestOptions?: TRequestOptions;
    };
    bulkDelete?: {
      tanstackOptions?: Partial<
        UseMutationOptions<T, Error, { ids: (number | string)[] }, unknown>
      >;
      requestOptions?: TRequestOptions;
    };
  };
  validateQuery?: string[];
};

const getOffsetFromUrl = (url: string | null) => {
  if (!url) return undefined;
  const urlObj = new URL(url);
  const searchParams = new URLSearchParams(urlObj.search);
  return searchParams.get("offset");
};

const createCrudService = <
  T extends Record<string, unknown>,
  Q extends Record<string, unknown>,
  B extends Record<string, unknown> = Record<string, unknown>
>({
  queryKeys,
  url,
  factory,
}: TCreateCrudService<T, B>) => {
  const predicate = (q: Query) => {
    return queryKeys.some(
      (query) => Array.isArray(q.queryKey) && q.queryKey[0] === query
    );
  };

  return {
    useFetch: (
      params?: Partial<Q>,
      options?: Partial<UseQueryOptions<TApiResponse<T>>>
    ) =>
      useQuery({
        queryKey: [...queryKeys, params],
        queryFn: async () =>
          await request<TApiResponse<T>>({
            url: `${url}/`,
            query: params,
            ...factory?.query?.requestOptions,
          }),
        ...factory?.query?.tanstackOptions,
        ...options,
      }),

    useFetchOne: <TData = T>(
      { id }: { id?: string | number | null },
      options?: Partial<UseQueryOptions<TData>>
    ) => {
      return useQuery({
        queryKey: [...queryKeys.concat("single"), id],
        queryFn: async () =>
          await request<TData>({
            url: `${url}/${id}/`,
            ...factory?.queryOne?.requestOptions,
          }),
        enabled: !!id,
        ...options,
      });
    },

    useFetchInfinite: (
      params?: Partial<Q>,
      options?: Partial<
        UseInfiniteQueryOptions<
          TApiResponse<T>,
          Error,
          InfiniteData<TApiResponse<T>>,
          readonly unknown[],
          unknown
        >
      >
    ) => {
      return useInfiniteQuery({
        queryKey: [...queryKeys.concat("infinite"), params],
        queryFn: async ({ pageParam }) => {
          return await request<TApiResponse<T>>({
            url: `${url}/`,
            query: { offset: pageParam, ...params },
            ...factory?.infiniteQuery?.requestOptions,
          });
        },
        getNextPageParam: (lastPage) => getOffsetFromUrl(lastPage.next),
        getPreviousPageParam: (firstPage) =>
          getOffsetFromUrl(firstPage.previous),
        initialPageParam: null,
        ...factory?.infiniteQuery?.tanstackOptions,
        ...options,
      });
    },

    useCreate: () => {
      return useMutation({
        mutationFn: async (body?: B) => {
          return await request<T>({
            url: `${url}/`,
            body,
            method: "POST",
            ...factory?.create?.requestOptions,
          });
        },

        onSettled: () => queryClient.invalidateQueries({ predicate }),
        ...factory?.create?.tanstackOptions,
      });
    },

    useUpdate: () => {
      return useMutation({
        mutationFn: async ({
          id,
          ...body
        }: Partial<Omit<B, "id">> & { id: number | string }) => {
          return await request<T>({
            url: `${url}/${id}/`,
            method: "PATCH",
            body,
            ...factory?.update?.requestOptions,
          });
        },

        onSettled: () => queryClient.invalidateQueries({ predicate }),
        ...factory?.update?.tanstackOptions,
      });
    },

    useDelete: () => {
      return useMutation({
        mutationFn: async ({ id }: { id: number | string }) =>
          await request<T>({
            url: `${url}/${id}/`,
            method: "DELETE",
            ...factory?.delete?.requestOptions,
          }),

        onSettled: () => queryClient.invalidateQueries({ predicate }),
        ...factory?.delete?.tanstackOptions,
      });
    },

    getCachedData: () => {
      const queries = queryClient.getQueriesData<TApiResponse<T>>({
        predicate: (query) => {
          const key = query.queryKey;
          if (!Array.isArray(key)) return false;

          const startsWithQueryKeys = queryKeys.every(
            (qk, index) => key[index] === qk
          );
          if (!startsWithQueryKeys) return false;

          return !key.includes("single") && !key.includes("infinite");
        },
      });
      return queries[0]?.[1];
    },

    getCachedOneData: () => {
      const queries = queryClient.getQueriesData<T>({
        predicate: (query) => {
          const key = query.queryKey;
          if (!Array.isArray(key)) return false;

          const startsWithQueryKeys = queryKeys.every(
            (qk, index) => key[index] === qk
          );
          if (!startsWithQueryKeys) return false;

          return key.includes("single");
        },
      });
      return queries[0]?.[1];
    },

    getCachedInfiniteData: () => {
      const queries = queryClient.getQueriesData<InfiniteData<TApiResponse<T>>>(
        {
          predicate: (query) => {
            const key = query.queryKey;
            if (!Array.isArray(key)) return false;

            const startsWithQueryKeys = queryKeys.every(
              (qk, index) => key[index] === qk
            );
            if (!startsWithQueryKeys) return false;

            return key.includes("infinite");
          },
        }
      );
      return queries[0]?.[1];
    },
  };
};

export default createCrudService;
