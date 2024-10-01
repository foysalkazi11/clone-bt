import { Bounce, ToastOptions, toast } from "react-toastify";

export const toastError = (message: string, options?: ToastOptions<{}>) => {
  toast.error(message, {
    position: "top-right",
    autoClose: 3000,
    hideProgressBar: false,
    closeOnClick: true,
    draggable: true,
    progress: undefined,
    theme: "light",
    transition: Bounce,
    ...options,
  });
};

export const toastSuccess = (message: string, options?: ToastOptions<{}>) => {
  toast.success(message, {
    position: "top-right",
    autoClose: 3000,
    hideProgressBar: false,
    closeOnClick: true,
    draggable: true,
    progress: undefined,
    theme: "light",
    transition: Bounce,
    ...options,
  });
};
