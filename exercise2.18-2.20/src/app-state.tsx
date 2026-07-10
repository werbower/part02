import { create } from "zustand";
import { apiService } from "./services/api.service";

interface AppStore {

    results: Country[]
    searchResults: Country[]
    view?: Country
    weather?: Weather

    load: () => void
    search: (x: string) => void
    setView: (x: Country) => void
    loadWeather: (x?: Country) => void
}



export interface Country {
    name: { common: string, official: string }
    capital: string[]
    area: number
    languages: { [key: string]: string }
    flags: { png: string, svg: string }
    capitalInfo: { latlng: number[] }
}

export interface Weather {
    coord: { lat: number, lon: number }
    main: { temp: number }
    wind: { speed: number }
    weather: [{ icon: string }]
}


export const useApp = create<AppStore>((set, get) => {

    return {
        results: [],
        searchResults: [],


        load: () => {
            apiService.get().then(results => {
                set({ results: results.data })
            })
        },

        search: (searchTerm: string) => {

            const searchVal = (searchTerm || '').trim().toLowerCase()
            const allResults = get().results
            const searchResults = allResults.filter(country => (country.name?.common || '').toLowerCase().includes(searchVal))

            set({ searchResults, view: searchResults.length === 1 ? searchResults[0] : undefined })
        },
        setView: (x: Country) => {
            set({ view: x, weather: undefined })
        },

        loadWeather: (x?: Country) => {
            if (!x?.capitalInfo?.latlng)
                return set({ weather: undefined })

            apiService.weather({ lat: x.capitalInfo.latlng[0], lon: x.capitalInfo.latlng[1] }).then(result => {
                const weather = result.data as Weather
                const current = get().view
                if (current && current.capitalInfo.latlng[0] === weather.coord.lat &&
                    current.capitalInfo.latlng[1] === weather.coord.lon) {
                    set({ weather })
                }
            })

        }

    }
}

)