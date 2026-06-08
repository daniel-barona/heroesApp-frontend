import { createContext, useEffect, useState, type PropsWithChildren } from "react";
import type { Hero } from "../types/hero-interface";


interface favoritesHeroeContext {
    // piezas de estado
    favorites: Hero[],
    favoriteCount: number,
    // metodos
    isFavorite: (hero:Hero) => boolean,
    toggleFavorite: (hero: Hero) => void,
}


// eslint-disable-next-line react-refresh/only-export-components
export const FavoritesHeroeContext = createContext({} as favoritesHeroeContext)


const getFavoritesFromLocalStorage = ():Hero[] => {
    const favorites = localStorage.getItem('favorites')
    return favorites ? JSON.parse(favorites) : []
}


export const FavoritesHeroeProvider = ({ children }: PropsWithChildren) => {
    
    
    const[favorites, setFavorites] = useState<Hero[]>(getFavoritesFromLocalStorage())

    const toggleFavorite = (hero: Hero) => {
        const heroExist = favorites.find(h => h.id === hero.id);

        if (heroExist) {
            setFavorites(favorites.filter(h => h.id !== hero.id))
            return
        }
        setFavorites([...favorites, hero])
    }

    useEffect( () => {
        localStorage.setItem('favorites', JSON.stringify(favorites))
    }, [favorites]) 

    return (
        <FavoritesHeroeContext value={{
            favorites: favorites,
            favoriteCount: favorites.length, 
            isFavorite: (hero:Hero) => favorites.some((h) => h.id === hero.id), 
            toggleFavorite: toggleFavorite
            }}>
            {children}

        </FavoritesHeroeContext>
    )
}
