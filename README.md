# JNEC – Equipment rental frontend (React + Vite)

## Run
```bash
npm install
cp .env.example .env     # set VITE_BIZ_PHONE
npm run dev              # http://localhost:5173
npm run build            # production build in /dist
```

## How ordering works now
`src/api.js → submitOrder()`
- `VITE_API_URL` empty → opens the phone's SMS app with the order filled in (customer taps send).
- `VITE_API_URL` set → POSTs `{ customer, items }` to `${VITE_API_URL}/api/orders` (the backend in step 2 sends SMS + email automatically).

## Edit content
- Equipment list: `src/data/equipment.js`
- Company name / phone: `src/config.js` and `.env`
- Stats: `src/components/Stats.jsx`
