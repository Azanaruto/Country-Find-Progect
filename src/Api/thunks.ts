import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";


export const getAllCountios = createAsyncThunk('all-get', async ()=> {
  const res =  await axios.get('https://restcountries.com/v3.1/all?fields=name,capital,region,population,flags')
  return res.data
})

export const getNameCountries = createAsyncThunk('name-get', async (name:string | undefined)=> {
   const res = await axios.get(`https://restcountries.com/v3.1/name/${name}?fullText=true`)
   return res.data
})

export const getBorderCountries = createAsyncThunk('border-get', async (arr:string[])=> {
  const res = await axios.get(`https://restcountries.com/v3.1/alpha?codes=${arr.join(',')}`)
  return res.data
})

export const getRegionCountries = createAsyncThunk('region-get', async(region:string)=> {
  const res = await axios.get(`https://restcountries.com/v3.1/region/${region}`)
  return res.data
})