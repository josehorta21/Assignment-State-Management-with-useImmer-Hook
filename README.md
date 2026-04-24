# User Profile with Immer 👤

React assignment: complex nested state management using the `useImmer` hook.

## 🚀 Getting Started

Open the folder in Visual Studio Code and run:

```bash
npm install
npm run dev
```

Then open `http://localhost:5173` in your browser.

## 📂 Project Structure

```
user-profile-immer/
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
└── src/
    ├── main.jsx                      # React entry point
    ├── App.jsx                       # Root component
    ├── App.css
    ├── index.css                     # Global styles
    ├── UserProfileWithImmer.jsx      # ⭐ Main assignment component
    └── UserProfileWithImmer.css      # Component styles
```

## ✅ Requirements Met

- `useImmer` imported from `use-immer`
- State initialized with deeply nested structure: `name`, `email`, `contactDetails` (phone, address), `preferences` (newsletter, notifications)
- **`updateContactDetails`** — directly mutates `draft.contactDetails.phone` and `draft.contactDetails.address`
- **`toggleNewsletterSubscription`** — flips `draft.preferences.newsletter` boolean
- Input fields for name, phone, and address
- Toggle buttons for newsletter and notifications preferences
- Live state display including a raw `<pre>` JSON view

## 🎓 React Concepts Demonstrated

- `useImmer` for deeply nested state
- Direct draft mutation without spread operators
- Nested object updates (`draft.contactDetails.phone = newPhone`)
- Boolean toggling on nested fields
- Controlled inputs with `onChange` handlers
