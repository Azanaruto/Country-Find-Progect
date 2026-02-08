import { useDispatch, useSelector } from "react-redux";
import Form from "../../components/Form/Form";
import styles from "./home.module.css";
import type { AppDispatch, RootState } from "../../Redux/store";
import { useEffect, useState } from "react";
import { getAllCountios, getRegionCountries } from "../../Api/thunks";
import Cart from "../../components/Cart/Cart";
import { useMemo } from "react";
import { Box,FormControl, InputLabel,Select ,MenuItem, type SelectChangeEvent, IconButton,Backdrop,CircularProgress} from "@mui/material";
import CloseIcon from '@mui/icons-material/Close';
interface Country {
  name: {
    common: string;
  };
  region: string;
  population: string;
  flags: {
    png: string;
  };
  capital: string[];
}



const Home = () => {
  const dispatch = useDispatch<AppDispatch>();
    const [select,setSelect] = useState('')
  useEffect(() => {
    dispatch(getAllCountios());
  }, [dispatch]);

  useEffect(()=> {
     dispatch(getRegionCountries(select))
  },[select,dispatch])

  const [countrChange, setCoutrChange] = useState<string>("");

  
const handleChange = (event: SelectChangeEvent)=> {
     setSelect(event.target.value)
}

  const { data, region, loading,theme } = useSelector((state: RootState) => state.countr) as {data: Country[]; region:Country[]; loading:boolean; theme:boolean}

  const oneCountr = useMemo(()=> {
    if (!data) return
    return data.filter((elem) =>
    elem.name.common.toLowerCase().includes(countrChange.toLowerCase())
  );
  },[data,countrChange])


  if (loading) {
    return (
      <Backdrop
        sx={(theme) => ({
          color: "#fff",
          zIndex: theme.zIndex.drawer + 1,
        })}
        open={true}
      >
        <CircularProgress color="inherit" />
      </Backdrop>
    );
  }



  return (
    <div className={styles.home}>
       <div className= {styles.formFind}>
         <Form setCoutrChange={setCoutrChange} />
          <Box sx={{ minWidth: 200, position: 'relative' }}>
      <FormControl fullWidth>
        <InputLabel id="demo-simple-select-label" sx={{color: theme ? '' : 'white'}}>Filter By rgion</InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={select}
          label="Age"
          onChange={handleChange}
            endAdornment={
      select && (
        <IconButton
          size="small"
          onClick={() => setSelect("")}
          sx={{ mr: 1 }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      )
    }
        >
          <MenuItem value={'Africa'}>Africa</MenuItem>
          <MenuItem value={'Americas'}>Americas</MenuItem>
          <MenuItem value={'Antarctic'}>Antarctic</MenuItem>
          <MenuItem value={'Asia'}>Asia</MenuItem>
          <MenuItem value={'europe'}>Europe</MenuItem>
          <MenuItem value={'Oceania'}>Oceania</MenuItem>
        </Select>
      </FormControl>
    </Box>
       </div>
      <div className={styles.carts}>
          { select  ?  region.map((elem) => (
              <Cart
              key={elem.name.common}
                name={elem.name.common}
                region={elem.region}
                population={elem.population}
                image={elem.flags.png}
                capital={elem.capital ? elem?.capital[0]: 'N/A'}
              />
            )) : oneCountr &&
            oneCountr.map((elem) => (
              <Cart
              key={elem.name.common}
                name={elem.name.common}
                region={elem.region}
                population={elem.population}
                image={elem.flags.png}
                capital={elem.capital[0] ? elem.capital[0]: 'N/A'}
              />
            ))}
      </div>
    </div>
  );
};

export default Home;
