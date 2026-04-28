# 🌍 Country Find

> A sleek React application for exploring countries around the world — search, filter, and dive into detailed information about any country.

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-2.x-764ABC?style=for-the-badge&logo=redux&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![MUI](https://img.shields.io/badge/MUI-7-007FFF?style=for-the-badge&logo=mui&logoColor=white)

---

## ✨ Features

- 🔍 **Live Search** — instantly filter countries as you type using autocomplete
- 🗺️ **Filter by Region** — browse countries by Africa, Americas, Asia, Europe, Oceania, or Antarctic
- 📄 **Country Detail Page** — view official name, population, region, subregion, capital, and area
- 🌐 **Google Maps Link** — open any country's location directly in Google Maps
- 🔗 **Border Countries** — navigate to neighboring countries with one click
- 🌙 **Dark / Light Mode** — toggle between themes, fully styled across all components
- ⏳ **Loading States** — smooth loading spinner while data is being fetched

---

## 📸 Screenshots

| Home Page (Light) | Home Page (Dark) |
|:-----------------:|:----------------:|
| 🌞 Light theme with country cards | 🌙 Dark theme with country cards |

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **React 19** | UI framework |
| **TypeScript** | Type safety |
| **Redux Toolkit** | Global state management |
| **React Router v7** | Client-side routing |
| **Axios** | HTTP requests |
| **Material UI v7** | UI components |
| **Vite** | Build tool & dev server |
| **REST Countries API** | Country data source |

---

## 🚀 Getting Started

### Prerequisites

- Node.js `v18+`
- npm or yarn

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Azanaruto/Country-Find-Progect.git

# 2. Navigate to the project folder
cd Country-Find-Progect

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

---

## 📁 Project Structure

```
src/
├── Api/
│   └── thunks.ts            # Async Redux thunks (API calls)
├── Redux/
│   ├── CountrSlice/
│   │   └── CountrSlice.ts   # Redux slice (state, reducers)
│   └── store.ts             # Redux store configuration
├── components/
│   ├── Cart/                # Country card component
│   ├── Form/                # Search autocomplete component
│   └── Header/              # App header with theme toggle
├── MainLayout/              # Layout wrapper with Outlet
├── pages/
│   ├── Home/                # Main page (search + filter + cards)
│   └── DetailCountries/     # Country detail page
├── App.tsx                  # Routes & theme wrapper
└── main.tsx                 # Entry point
```

---

## 🌐 API Reference

This project uses the free [REST Countries API](https://restcountries.com).

| Endpoint | Usage |
|---|---|
| `/v3.1/all` | Fetch all countries (name, capital, region, population, flag) |
| `/v3.1/name/:name` | Fetch full details for a specific country |
| `/v3.1/alpha?codes=` | Fetch border countries by alpha codes |
| `/v3.1/region/:region` | Fetch countries by region |

---

## 🎨 Theme Support

The app supports **Dark** and **Light** modes, toggled from the header. Theme state is stored in Redux and applied globally across all components including cards, search bar, header, and detail pages.

---

## 📦 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start local development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint checks |

---

## 🤝 Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request.

1. Fork the project
2. Create your feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m 'Add my feature'`
4. Push to the branch: `git push origin feature/my-feature`
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">Made with ❤️ by <a href="https://github.com/Azanaruto">Azanaruto</a></p>
