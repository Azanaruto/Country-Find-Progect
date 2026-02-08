import { createSlice } from "@reduxjs/toolkit";
import {
  getAllCountios,
  getBorderCountries,
  getNameCountries,
  getRegionCountries,
} from "../../Api/thunks";

const initialState = {
  data: [],
  results: [],
  error: "",
  loading: false,
  borders: [],
  theme: false,
  region: [],
};

const CountrSlice = createSlice({
  name: "countr-slice",
  initialState,
  reducers: {
    clearBorder: (state) => {
      state.borders = [];
    },
    ChangeTheme: (state) => {
      state.theme = !state.theme;
    },
  },
  // AllCountry Api
  extraReducers: (builder) => {
    builder
      .addCase(getAllCountios.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllCountios.fulfilled, (state, action) => {
        state.loading = false;
        state.error = "";
        state.data = action.payload;
      })
      .addCase(getAllCountios.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "New Data";
      })

      // NameCountry Api
      .addCase(getNameCountries.pending, (state) => {
        state.results = [];
        state.borders = [];
        state.loading = true;
      })
      .addCase(getNameCountries.fulfilled, (state, action) => {
        state.loading = false;
        state.error = "";
        state.results = action.payload;
      })
      .addCase(getNameCountries.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Not Found";
      })
      // borders Api
      .addCase(getBorderCountries.pending, (state) => {
        state.loading = true;
      })
      .addCase(getBorderCountries.fulfilled, (state, action) => {
        state.error = "";
        state.loading = false;
        state.borders = action.payload;
      })
      .addCase(getBorderCountries.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Not Found";
      })
      // region
      .addCase(getRegionCountries.pending, (state) => {
        state.loading = true;
      })
      .addCase(getRegionCountries.fulfilled, (state, action) => {
        state.error = "";
        state.loading = false;
        console.log(action.payload)
        state.region = action.payload;
      })
      .addCase(getRegionCountries.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Not Found";
      });
  },
});
export const { clearBorder, ChangeTheme } = CountrSlice.actions;
export default CountrSlice.reducer;
