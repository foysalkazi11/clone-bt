import { Id, TypeOptions, toast } from "react-toastify";

type TTostType = "success" | "error" | "info" | "warning";
type TTostPosition =
  | "top-right"
  | "top-left"
  | "bottom-right"
  | "bottom-left"
  | "bottom-center";

type notificationProps = (
  type?: TTostType,
  content?: string,
  position?: TTostPosition,
  autoClose?: number,
  hideProgressBar?: boolean,
  closeOnClick?: boolean,
  pauseOnHover?: boolean,
  draggable?: boolean,
  progress?: number,
) => void;

const notification: notificationProps = (
  type = "success",
  content = "",
  position = "top-right",
  autoClose = 3000,
  hideProgressBar = false,
  closeOnClick = true,
  pauseOnHover = true,
  draggable = true,
  progress = 0,
) => {
  // Handle existing notification types (success, error, info, warning)
  toast[type](content, {
    position,
    autoClose,
    hideProgressBar,
    closeOnClick,
    pauseOnHover,
    draggable,
    progress,
  });
};

export default notification;

export const notificationLoading = (content: string = "Loading...") => {
  const id = toast.loading(content, {
    position: "top-right",
    autoClose: 3000, // Disable auto-close for loading state
    hideProgressBar: false,
    closeOnClick: true, // Prevent closing on click during loading
    pauseOnHover: true,
    draggable: true,
  });
  return id;
};
export const notificationDismiss = (id: Id) => {
  toast.dismiss(id);
};

export const notificationUpdate = (
  id: Id,
  render: string,
  type: TypeOptions = "success",
) => {
  toast.update(id, { render, type, isLoading: false, autoClose: 3000 });
};
