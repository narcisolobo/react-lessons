import { useReducer } from 'react';
import { ToastsStateContext, ToastsDispatchContext } from './ToastsContext';
import { initialToastsState, toastsReducer } from '../reducers/toastsReducer';

function ToastsProvider({ children }) {
  const [state, dispatch] = useReducer(toastsReducer, initialToastsState);

  return (
    <ToastsStateContext.Provider value={state}>
      <ToastsDispatchContext.Provider value={dispatch}>
        {children}
      </ToastsDispatchContext.Provider>
    </ToastsStateContext.Provider>
  );
}

export default ToastsProvider;
