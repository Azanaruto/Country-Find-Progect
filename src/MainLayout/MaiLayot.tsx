import { Outlet } from "react-router-dom"
import Header from "../components/Header/Header"
import { useSelector } from "react-redux"
import type { RootState } from "../Redux/store"
import styles from './mainLayout.module.css'
const MaiLayot = () => {
    const {theme} = useSelector((state:RootState) => state.countr)
  return (
    <div>
         <Header/>
         <div  className= {`${styles.main} ${theme? styles.sun : styles.moon}`} >
            <Outlet />
         </div>
    </div>
  )
}

export default MaiLayot
