import TextField from "@mui/material/TextField";
import Stack from "@mui/material/Stack";
import Autocomplete from "@mui/material/Autocomplete";
import styles from "./form.module.css";
import { useSelector } from "react-redux";
import type { RootState } from "../../Redux/store";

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

interface typePropsForm {
  setCoutrChange: (val: string) => void;
}

const Form = ({ setCoutrChange }: typePropsForm) => {
  const { data, theme } = useSelector((state: RootState) => state.countr) as {
    data: Country[];
    theme:boolean
  }

  return (
    <div className={styles.form}>
      <Stack
        spacing={2}
        sx={{
          width: 400,
        }}
      >
        <Autocomplete
          id="free-solo-demo"
          freeSolo
          options={data.map((option) => option.name.common)}
          onInputChange={(event, value) => {
            setCoutrChange(value);
          }}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Search for a country..."
              sx={{
                "& .MuiOutlinedInput-root": {
                  backgroundColor: theme ? "#ffffff" : "#2b3945",
                  boxShadow: theme ? 'hsla(210, 8%, 62%, .2) 0 8px 24px;': "0 2px 4px rgba(0,0,0,0.05)",
                  borderRadius: "20px",

                  "& fieldset": {
                    border: "none",
                  },
                },
                "& .MuiInputBase-input": {
                  color: theme ? "#0f172a" : "#ffffff",
                },
                "& label": {
                  color: theme ? "#64748b" : "#cbd5e1",
                },
                "& label.Mui-focused": {
                  color: theme ? "#334155" : "#ffffff",
                },
              }}
            />
          )}
        />
      </Stack>
    </div>
  );
};

export default Form;
