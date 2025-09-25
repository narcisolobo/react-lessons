import { useContext, useEffect, useState } from 'react';
import { ToastsDispatchContext } from '../contexts/ToastsContext';
import styles from './toast.module.css';

function Toast({ toast }) {
  const [visible, setVisible] = useState(true);
  const { id, variant, message } = toast;
  const dispatch = useContext(ToastsDispatchContext);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setVisible(false);
      setTimeout(() => {
        /**
         * TODO: Dispatch a 'REMOVE_TOAST' action with { id } as the payload
         */
      }, 300);
    }, 3000);

    return () => clearTimeout(timeout);
  }, [dispatch, id]);

  const handleClickClose = () => {
    setVisible(false);
    setTimeout(() => {
      /**
       * TODO: Dispatch a 'REMOVE_TOAST' action with { id } as the payload
       */
    }, 300);
  };

  return (
    <div
      role="alert"
      style={{ zIndex: 1000 }}
      className={`alert alert-${variant} alert-dismissible ${
        visible ? styles['slide-in'] : styles['slide-out']
      }`}>
      {message}
      <button
        type="button"
        className="btn-close"
        aria-label="Close"
        onClick={handleClickClose}></button>
    </div>
  );
}

export default Toast;
