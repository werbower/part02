import axios from "axios"

const baseUrl = 'https://studies.cs.helsinki.fi/restcountries/api/'

const appid = import.meta.env.VITE_SOME_KEY
const units = 'metric'
const wUrl = 'https://api.openweathermap.org/data/2.5/weather'

type WeatherProp = {lat: number, lon: number}

export const apiService = {
    get: () => axios.get(`${baseUrl}all`),

    weather: ({lat, lon}: WeatherProp)=>{
        return axios.get(wUrl, {params: {lat, lon, appid, units}})
    }

}