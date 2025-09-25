# Gotta Fetch ’Em All!

**Theme:** Consuming APIs with React
**API:** [PokéAPI](https://pokeapi.co)

---

## Base Level – Pokédex Preview

- Fetch the **first 20 Pokémon** using:
  ```
  https://pokeapi.co/api/v2/pokemon?limit=20
  ```
- Display a **simple list of names**.

_This introduces basic API calls and rendering lists in React._

---

## Jam-Master Bonus – Pagination Journey

- Use the `next` and `previous` URLs from the API response to add **pagination buttons**.
- Disable buttons when `next` or `previous` is `null`.
- Preserve results while new pages load (optional).

_Students practice conditional rendering, `useEffect` triggers, and `setState` timing._

---

## Maestro Bonus – Adjustable Trainer Lens

- Add a **form input** to allow the user to set how many Pokémon to fetch per page (`limit`).
- Reset pagination (`offset`) to `0` when the form is submitted.

_This introduces dynamic query parameters and form handling in React._

---

## Virtuoso Bonus – Fully Evolved Pokédex

- For each Pokémon in the list:
  - Use `.url` to fetch full Pokémon details via `Promise.all()`.
  - Display:
    - ID (with zero padding, e.g., `#0042`)
    - `sprites.front_default` (with fallback)
    - `types` (e.g. Grass / Poison)
- Add a **“View Details”** button or icon for each Pokémon that links to a separate details page.
- Use React Router’s `state` to pass the enriched Pokémon object.
- On the details page, display:
  - Name
  - Pokédex number
  - Sprite
  - Types (with styled badges)
  - Height & weight (in meters and kilograms)
  - Base stats as a chart (e.g., using Recharts)

_This reinforces multi-level async operations, state sharing via router, and real-world UI polish._
