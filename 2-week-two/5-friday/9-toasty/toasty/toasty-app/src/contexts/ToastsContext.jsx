import { createContext } from 'react';

const ToastsStateContext = createContext(null);
const ToastsDispatchContext = createContext(null);

export { ToastsStateContext, ToastsDispatchContext };
