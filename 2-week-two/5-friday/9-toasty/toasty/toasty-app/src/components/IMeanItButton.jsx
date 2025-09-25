import { useContext } from 'react';
import { ToastsDispatchContext } from '../contexts/ToastsContext';

function IMeanItButton() {
  const dispatch = useContext(ToastsDispatchContext);

  return (
    <button
      type="button"
      className="btn btn-danger w-25"
      onClick={() => {
        /**
         * TODO: Dispatch an ADD_TOAST action with a message scaring the user.
         * Use the 'danger' variant. You’ve seen this action shape before!
         * Hint: refer to the exampleAction object in toastsReducer.js
         */
      }}>
      do not press
    </button>
  );
}

export default IMeanItButton;
