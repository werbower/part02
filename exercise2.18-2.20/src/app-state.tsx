import { create } from "zustand";
import { apiService } from "./services/api.service";

interface AppStore {

    results: Country[]
    searchResults: Country[]
    view?: Country

    load: () => void
    search: (x: string) => void
    setView: (x: Country) => void
}



export interface Country {
    name: { common: string, official: string },
    capital: string[],
    area: number,
    languages: { [key: string]: string },
    flags: { png: string, svg: string },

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
        setView: (x: Country) => set({ view: x })

    }
}

)