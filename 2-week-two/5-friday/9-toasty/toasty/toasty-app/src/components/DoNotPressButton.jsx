import { useContext } from 'react';
import { ToastsDispatchContext } from '../contexts/ToastsContext';

function DoNotPressButton() {
  const dispatch = useContext(ToastsDispatchContext);

  return (
    <button
      type="button"
      className="btn btn-warning w-25"
      onClick={() => {
        /**
         * TODO: Dispatch an ADD_TOAST action with a message warning the user.
         * Use the 'warning' variant. You’ve seen this action shape before!
         * Hint: refer to the exampleAction object in toastsReducer.js
         */
      }}>
      do not press
    </button>
  );
}

export default DoNotPressButton;
