import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import { Typography } from "@mui/material";
import styles from "./cart.module.css";
import { useNavigate } from "react-router-dom";
import {  useSelector } from "react-redux";
import type { RootState } from "../../Redux/store";

interface typeCountrcart {
  image: string;
  name: string;
  population: string;
  region: string;
  capital: string;
}

const Cart = ({ image, name, population, region, capital }: typeCountrcart) => {
  const navigate = useNavigate();
  const handlePage = () => {
    navigate(`/countr/${name}`)
  };
  const { theme } = useSelector((state: RootState) => state.countr);
  return (
    <Card
      sx={{
        width: 250,
        cursor: "pointer",
        backgroundColor: theme ? "#ffffff": "#1e293b" ,
        color: theme ?"#0f172a" : "#e5e7eb" ,
        transition: "0.3s",

        "& .MuiTypography-body2": {
          color: theme ? "#475569": "#cbd5f5" ,
        },
      }}
      className={`${styles.cart}`}
      onClick={handlePage}
    >
      <CardMedia sx={{ height: 150 }} image={image} title={name} />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {name}
        </Typography>
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          <span style={{ fontWeight: "bold" }}>Population</span>: {population}
        </Typography>
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          <span style={{ fontWeight: "bold" }}>Region</span>: {region}
        </Typography>
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          <span style={{ fontWeight: "bold" }}>Capital</span>: {capital}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default Cart;
