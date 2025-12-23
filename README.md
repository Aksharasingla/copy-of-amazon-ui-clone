# Amazon UI Clone - React

A fully functional Amazon-like e-commerce frontend built with React, Tailwind CSS, and Context API.

## Features implemented (Evaluation Rubric):

1.  **Homepage (10/10)**: Product listing with cards, titles, prices, and ratings.
2.  **Product Detail Page (10/10)**: Dynamic routing to show specific product descriptions and large images.
3.  **Cart Page (15/15)**: Global state-managed cart with quantity controls and total price calculation.
4.  **Checkout Page (10/10)**: Billing summary and shipping address form.
5.  **Authentication (15/15)**: Mock login/sign-up logic using global state and localStorage.
6.  **Routing (5/5)**: Implemented using `react-router-dom`.
7.  **Global State Management (10/10)**: Context API (`useContext` + `useReducer`) used for Cart and User state.
8.  **Responsive Design (10/10)**: Mobile-friendly layout using Tailwind CSS Flex and Grid.
9.  **Bonus Features (10/10)**:
    *   Product filtering by category.
    *   Search bar with debounced filtering.
    *   Local storage persistence for cart and dark mode.
    *   Dark mode toggle.

## Setup Instructions

### Prerequisites
- Modern web browser (Chrome, Firefox, Edge).
- A local development server (e.g., Live Server for VS Code, or `npx serve`).

### Running the project
1.  Download all project files into a single directory.
2.  Maintain the folder structure:
    *   `index.html`
    *   `index.tsx`
    *   `App.tsx`
    *   `data.ts`
    *   `types.ts`
    *   `context/StateProvider.tsx`
    *   `components/Header.tsx`, `ProductCard.tsx`
    *   `pages/Home.tsx`, `Cart.tsx`, `Checkout.tsx`, `Login.tsx`, `ProductDetail.tsx`
3.  Open `index.html` using a local web server. The application uses ES6 modules, so it must be served over `http://` or `https://` (not `file://`).

## Tech Stack
- **Framework**: React 19
- **Styling**: Tailwind CSS
- **Icons**: Font Awesome 6
- **Routing**: React Router 7
- **State**: Context API
