import axios from "axios"

const baseUrl = 'https://studies.cs.helsinki.fi/restcountries/api/'

export const apiService = {
    get: () => axios.get(`${baseUrl}all`)
}