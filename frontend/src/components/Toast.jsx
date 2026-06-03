import { useEffect } from "react";
import "./Toast.css";

export default function Toast({
  message,
  type,
  onClose
}) {

  useEffect(() => {

    const timer = setTimeout(
      onClose,
      type === "info" ? 1500 : 3000
    );

    return () => clearTimeout(timer);

  }, [onClose, type]);

  return (
    <div className={`toast ${type}`}>
      {message}
    </div>
  );
}