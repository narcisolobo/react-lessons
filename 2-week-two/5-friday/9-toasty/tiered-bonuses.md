# Tiered Bonuses - Toast Notifications App

Here are the base and bonus levels for the Toast Notifications App.

## Base Level (Required)

- A button dispatches an ADD_TOAST action with a hardcoded message.
- Toasts appear on screen and auto-dismiss after 3 seconds.
- Users can manually dismiss toasts with a close button.
- Toasts are removed from global state using REMOVE_TOAST.
- Allow toast variants (e.g., info, success, error, warning) with styling.

## Jam-Master Bonus

- A form with a textarea lets users create custom messages.
- Add a button that dispatches a random compliment as a toast.
- Use a cap of 3 visible toasts by slicing the state array in ADD_TOAST.

## Maestro Bonus

- Add roll-your-own slide/fade transitions.
- Use visible state in each Toast to coordinate exit animations before removal.
- Apply custom CSS animations (slide in/out, fade, bounce, etc.).
