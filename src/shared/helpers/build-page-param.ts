import qs from "qs";

export const buildPageParam = (page: number) => {
  return qs.stringify(
    { page: page > 1 ? page : undefined },
    { addQueryPrefix: true, skipNulls: true }
  );
};
