import { createContext, useContext } from "react";

import { cn } from "@design-system/helpers/cn";
import { Spinner } from "@design-system/spinner";
import type { ComponentProps } from "react";

type TStateBoundryContext = {
  isLoading?: boolean;
  isError?: boolean;
  isNotFound?: boolean;
};

const StateBoundryContext = createContext<TStateBoundryContext>({});

export function StateBoundry({
  isLoading,
  isError,
  isNotFound,
  children,
}: TStateBoundryContext & {
  children: React.ReactNode;
}) {
  return (
    <StateBoundryContext.Provider value={{ isLoading, isError, isNotFound }}>
      {children}
    </StateBoundryContext.Provider>
  );
}

export const StateBoundryError = ({ ...props }: ComponentProps<"div">) => {
  const { isError } = useContext(StateBoundryContext);

  return isError && <div {...props} />;
};

export const StateBoundryLoading = ({
  className,
  children,
  ...props
}: ComponentProps<"div">) => {
  const { isLoading } = useContext(StateBoundryContext);

  return (
    isLoading && (
      <div
        className={cn("flex items-center justify-center", className)}
        {...props}
      >
        {children || <Spinner className="size-8" />}
      </div>
    )
  );
};

export const StateBoundryContent = ({ ...props }: ComponentProps<"div">) => {
  const { isNotFound, isError, isLoading } = useContext(StateBoundryContext);

  return !isNotFound && !isError && !isLoading && <div {...props} />;
};

export function StateBoundryNotFound({
  children,
  ...props
}: ComponentProps<"div">) {
  const { isNotFound, isError, isLoading } = useContext(StateBoundryContext);

  return (
    isNotFound && !isError && !isLoading && <div {...props}>{children}</div>
  );
}
