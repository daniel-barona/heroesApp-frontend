import { heroApi } from "../api/hero.api"
import type { Hero } from "../types/hero-interface"


const BASE_URL = import.meta.env.VITE_API_URL;


interface Options {
    name?: string,
    team?: string,
    category?: string,
    universe?: string,
    status?: string,
    strength?: number,
}


export const searchHeroAction = async(options: Options) => {
    const {name,category, team, status, universe, strength} = options

    if (!name && !team && !category && !universe && !status && !strength) {
        return[]
    }

    const { data } =  await heroApi.get<Hero[]>('/search', {
        params: {
            name, 
            category, 
            team, 
            status, 
            universe, 
            strength,
        }
    })

    return data.map(hero => ({
        ...hero,
        image: `${BASE_URL}/images/${hero.image}`
    }))
}