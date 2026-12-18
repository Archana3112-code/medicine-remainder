import { useEffect } from "react";
import { CheckIcon, AlertIcon } from "./Icons.jsx";

// A small message at the bottom of the screen that hides itself after 3 seconds.
function Toast({ message, type = "success", onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  return (
    <div className={"toast toast-" + type} role="status">
      {type === "success" ? <CheckIcon size={18} /> : <AlertIcon size={18} />}
      <span>{message}</span>
    </div>
  );
}

export default Toast;
