import { useContext } from 'react';
import { ToastsStateContext } from '../contexts/ToastsContext';
import Toast from './Toast';

function ToastContainer() {
  const { toasts } = useContext(ToastsStateContext);
  return (
    <div className="position-relative d-flex flex-column align-items-end gap-1">
      {toasts.map((toast) => (
        <Toast key={toast.id} toast={toast} />
      ))}
    </div>
  );
}

export default ToastContainer;
