import { useSearchParams } from "react-router-dom";

export const useGetCurrentPage = (): number => {
  const [searchParams] = useSearchParams();
  const currentPage = Number(searchParams.get("page") || 1);

  return currentPage;
};
