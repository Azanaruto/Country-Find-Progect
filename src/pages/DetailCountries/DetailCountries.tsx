import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../Redux/store";
import styles from "./detailCountries.module.css";
import Backdrop from "@mui/material/Backdrop";
import CircularProgress from "@mui/material/CircularProgress";
import { Button, Box } from "@mui/material";
import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getBorderCountries, getNameCountries } from "../../Api/thunks";
import { clearBorder } from "../../Redux/CountrSlice/CountrSlice";

interface Country {
  name: {
    common: string;
    official: string;
  };
  population: number;
  region: string;
  subregion?: string;
  capital?: string[];
  area: number;
  borders?: string[];
  flags?: {
    png: string;
  };
  maps: {
    googleMaps: string;
  };
}

const DetailCountries = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { name } = useParams<{ name: string | undefined }>();
  const navigate = useNavigate();

  const { results, loading, borders, theme } = useSelector(
    (state: RootState) => state.countr
  ) as {
    results: Country[];
    borders: Country[];
    loading: boolean;
    theme: boolean;
  };

  const countr: Country | null =
    results && results.length > 0 ? results[0] : null;

  useEffect(() => {
    dispatch(clearBorder());
    dispatch(getNameCountries(name));
  }, [name, dispatch]);

  useEffect(() => {
    if (countr?.borders && countr.borders?.length > 0) {
      dispatch(getBorderCountries(countr.borders));
    } else {
      dispatch(clearBorder());
    }
  }, [countr, dispatch]);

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

  if (!countr) {
    return <div className="Box">Данные о стране не найдены</div>;
  }

  return (
    <div className={`${styles.Box} ${theme ? styles.sun : styles.moon}`}>
      <div className={styles.boxImg}>
        <img src={countr.flags?.png ?? "нет флага"} />
      </div>

      <div className={styles.boxInformation}>
        <h1 className={styles.boxtitle}>{countr.name.common}</h1>

        <div className={styles.boxMain}>
          <div className={styles.left}>
            <p>
              <span>Offical Name:</span> {countr.name.official}
            </p>
            <p>
              <span>Population: </span> {countr.population}
            </p>
            <p>
              <span>Region:</span> {countr.region}
            </p>
            <p>
              <span>Sub Region:</span> {countr.subregion}
            </p>
            <p>
              <span>Capital:</span> {countr.capital?.[0] ?? "N/A"}
            </p>
          </div>

          <div className={styles.right}>
            <p>
              <span>Area: </span> {countr.area}
            </p>
          </div>
        </div>

        <div className={styles.map}>
          <span>Point At Map:</span>
          <Button
            variant="outlined"
            href={countr.maps.googleMaps}
            target="_blank"
          >
            Google
          </Button>
        </div>

        <div className={styles.border}>
          <span>Border Countries </span>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
            {borders && borders.length > 0
              ? borders.map((elem) => (
                  <Button
                    key={elem.name.common}
                    color="secondary"
                    onClick={() => {
                      navigate(`/countr/${elem.name.common}`);
                    }}
                  >
                    {elem.name.common}
                  </Button>
                ))
              : "Нет соседних стран"}
          </Box>
        </div>
      </div>
    </div>
  );
};

export default DetailCountries;
