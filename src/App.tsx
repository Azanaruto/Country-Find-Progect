import { Route, Routes } from "react-router-dom";
import MaiLayot from "./MainLayout/MaiLayot";
import Home from "./pages/Home/Home";
import DetailCountries from "./pages/DetailCountries/DetailCountries";
import styles from './App.module.css'
import { useSelector } from "react-redux";
import type { RootState } from "./Redux/store";
const App = () => {
    const {theme} = useSelector((state:RootState) => state.countr)
  return (
    <div className= {  ` ${styles.app} ${theme? styles.sun : styles.moon}`}>
      <Routes>
        <Route element={<MaiLayot />}>
          <Route path="/" element={<Home />} />
          <Route path="/countr/:name" element={<DetailCountries/>} />
        </Route>
      </Routes>
    </div>
  );
};

export default App;
