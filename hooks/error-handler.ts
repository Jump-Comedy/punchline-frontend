import { useAppDispatch } from "@store/store";
import { addError, addSuccess, clearMessages } from "@store/messages-slice";
import { toast } from "react-toastify";
import { toastOptions } from "@utils/toast-options";
import { setIsLoading } from "@store/site-slice";
import _ from "lodash";

type Func<T extends any[], R> = (...args: T) => Promise<R | undefined>;

type DisplayType = "toast" | "alert";

interface Options {
  successMessage?: string | React.ReactNode;
  successDisplay?: DisplayType;
  errorDisplay?: DisplayType;
  onErrorHandler?: (error: any) => void;
  showLoader?: boolean;
}

export function useErrorHandler<T extends any[], R>(
  func: Func<T, R>,
  options?: Options,
): (...args: T) => Promise<R | undefined> {
  const dispatch = useAppDispatch();

  return async function (...args: T) {
    let result;
    dispatch(clearMessages());
    if (options?.showLoader) {
      dispatch(setIsLoading(true));
    }
    try {
      result = await func(...args);
      if (options?.successMessage) {
        if (options?.successDisplay === "alert") {
          dispatch(addSuccess(options.successMessage));
        } else {
          toast.success(options.successMessage, toastOptions);
        }
      }
    } catch (error) {
      if (options?.onErrorHandler) {
        options.onErrorHandler(error);
      }
      const errorMessage = extractErrorMessage(error);
      if (options?.errorDisplay === "alert") {
        dispatch(addError(errorMessage));
      } else {
        toast.warning(errorMessage, toastOptions);
      }
    }
    if (options?.showLoader) {
      dispatch(setIsLoading(false));
    }
    return result;
  };
}

export function useNonModalErrorHandler<T extends any[], R>(
  func: Func<T, R>,
  options?: Options,
): (...args: T) => Promise<R | undefined> {
  return useErrorHandler(func, {
    errorDisplay: "alert",
    successDisplay: "alert",
    ...options,
  });
}

function extractErrorMessage(e: any) {
  if (e.data?.message) {
    return e.data.message;
  } else if (e.data?.error) {
    if (!_.isArray(e.data.error)) {
      return e.data.error;
    }
    if (e.data.error[0]?.message) {
      return e.data.error[0].message;
    } else {
      return e.data.error[0];
    }
  } else if (e.message) {
    return e.message;
  } else {
    return e.toString();
  }
}
