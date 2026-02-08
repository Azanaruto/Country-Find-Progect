import styles from './header.module.css'
import moon from '../../assets/icon-moon.svg'
import sun from '../../assets/icon-sun.svg'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from '../../Redux/store'
import { ChangeTheme } from '../../Redux/CountrSlice/CountrSlice'
const Header = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch<AppDispatch>()
  const {theme} = useSelector((state:RootState) => state.countr)
  return (
    <header className= {`${styles.header} ${theme ? styles.sun : styles.moon}` }>
     <h1 onClick={()=> navigate('/')} style={{cursor:'pointer'}}>Where in the World ? </h1>
      <div className= {styles.icons}>
             <img src= {theme ? sun : moon} alt="moon"  onClick={()=> dispatch(ChangeTheme())}/>
        <span className= {styles.logoTitle}>Dark Mode</span>
      </div>
    </header>
  )
}

export default Header
