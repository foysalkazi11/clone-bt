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
