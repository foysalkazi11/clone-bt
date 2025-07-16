// components/Modal.tsx
import React from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  className?: string;
  isBackdropCloseModal?: boolean;
}

const SimpleModal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  children,
  className = "",
  isBackdropCloseModal = false,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[5000]"
      onClick={() => isBackdropCloseModal && onClose()}
    >
      <div
        className={`bg-white rounded-2xl p-6 w-full max-w-md mx-4 relative ${className}`}
      >
        {children}
      </div>
    </div>
  );
};

export default SimpleModal;
