import { useContext } from 'react';
import { ToastsDispatchContext } from '../contexts/ToastsContext';

function CongratsButton() {
  const dispatch = useContext(ToastsDispatchContext);

  return (
    <button
      type="button"
      className="btn btn-success w-25"
      onClick={() => {
        /**
         * TODO: Dispatch an ADD_TOAST action with a message celebrating the user.
         * Use the 'success' variant. You’ve seen this action shape before!
         * Hint: refer to the exampleAction object in toastsReducer.js
         */
      }}>
      congrats
    </button>
  );
}

export default CongratsButton;
