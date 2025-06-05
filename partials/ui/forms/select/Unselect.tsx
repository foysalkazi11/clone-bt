import Icon from "@atomic/atoms/Icon/Icon.component";
import { faTimes } from "@fortawesome/pro-solid-svg-icons";

interface UnselectProps {
  children: React.ReactNode;
  onClose: () => void;
}
const Unselect = ({ children, onClose }: UnselectProps) => {
  return (
    <div className="relative group">
      <button
        onClick={onClose}
        className="absolute hidden left-1/2 -translate-x-1/2 top-[-16px] group-hover:flex bg-white border border-black text-black h-6 w-6 rounded-full items-center justify-center shadow-lg"
      >
        <Icon icon={faTimes} size={16} />
      </button>
      {children}
    </div>
  );
};

export default Unselect;
