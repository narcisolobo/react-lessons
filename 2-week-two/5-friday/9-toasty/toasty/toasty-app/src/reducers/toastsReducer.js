// For reference (not used in code)
const exampleAction = {
  type: 'ADD_TOAST',
  payload: {
    message: 'This is a toast!',
    variant: 'success',
  },
};

const initialToastsState = {
  toasts: [],
};

const VALID_VARIANTS = ['info', 'success', 'danger', 'warning'];

const toastsReducer = (state, action) => {
  const { toasts } = state;
  const { type, payload } = action;

  switch (type) {
    case 'ADD_TOAST':
      const variant = VALID_VARIANTS.includes(payload?.variant)
        ? payload.variant
        : 'info';
      const newToast = {
        id: crypto.randomUUID(),
        variant: variant,
        message: payload?.message || 'Message not found.',
      };
      return { toasts: [...toasts, newToast] };
    case 'REMOVE_TOAST':
      const filteredToasts = toasts.filter((toast) => toast.id !== payload.id);
      return { toasts: filteredToasts };
    default:
      console.error(
        `Unexpected action type: "${type}". Valid types: ADD_TOAST, REMOVE_TOAST.`
      );
      return state;
  }
};

export { initialToastsState, toastsReducer };
