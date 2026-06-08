import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, test } from "vitest";
import { FavoritesHeroeContext, FavoritesHeroeProvider } from "./favoriteHeroContext";
import { use } from "react";
import type { Hero } from "../types/hero-interface";


const mockHero = {
    id: 1,
    name: 'Batman',
} as unknown as Hero


const TestComponent = () => {
    const {favorites, favoriteCount, isFavorite, toggleFavorite} = 
    use(FavoritesHeroeContext)
    return (
        <div>
            <div data-testid="favorite-count">{favoriteCount}</div>
            <div data-testid="favorite-list">
                {favorites.map(hero => (
                    <div key={hero.id} data-testid={`hero-${hero.id}`}>
                        {hero.name}
                    </div>
                ))}
            </div>
            <button data-testid="toggle-favorite" 
            onClick={() => toggleFavorite(mockHero)}>
                Toggle Favorite
            </button>
            <div data-testid="is-favorite">
                {isFavorite(mockHero).toString()}
            </div>
        </div>
    )
}

// render del componente de prueba dentro del provider para poder acceder a las variables del contexto
const renderContextVariable = () => {
    return render(
        <FavoritesHeroeProvider>
            <TestComponent />
        </FavoritesHeroeProvider>
    )
}

describe('favoriteHeroeContext', () => {

    beforeEach(() => {
        //limpiar el localstorage antes de cada prueba
        localStorage.clear()
    })

    test('should initialize with default vales', () => {
        renderContextVariable()

        //confirmar contenido
        //screen.debug()

        expect(screen.getByTestId('favorite-count').textContent).toBe('0')
        expect(screen.getByTestId('favorite-list').children.length).toBe(0)
    })

    test('should add heroe to favorite when toggle-favorite is call', () => {
        renderContextVariable()
        const buttonFavorite = screen.getByTestId('toggle-favorite')
        fireEvent.click(buttonFavorite)

        //screen.debug()
        //evaluar objeto en el localsotrage
        console.log(localStorage.getItem('favorites'));
        expect(screen.getByTestId('is-favorite').textContent).toBe('true')
        //probar el heroe
        expect(screen.getByTestId('hero-1').textContent).toBe('Batman')
        //comprobar el guardado en el localstorage
        expect(localStorage.getItem('favorites')).toBe(JSON.stringify([mockHero]))
        // comprobar el +1
        expect(screen.getByTestId('favorite-count').textContent).toBe('1')
    })

    test('should remove heroe from favorites when toggle-favorite is call', () => {

        // verificar si funciona el beforeeach funciona para limpiar el localstorage
        //console.log(localStorage.getItem('favorites'));
        // asignar un heroe mock al localstorage para quitarlo (prueba)
        localStorage.setItem('favorites', JSON.stringify([mockHero]))
        
        renderContextVariable()
        //comprobar estado
        //screen.debug()
        const buttonFavorite = screen.getByTestId('toggle-favorite')
        fireEvent.click(buttonFavorite)


        //comprobar estado despues de quitar el heroe
        screen.debug()
        //evaluar objeto en el localsotrage debe estar vacio
        console.log(localStorage.getItem('favorites'));
        expect(screen.getByTestId('is-favorite').textContent).toBe('false')
        //probar el heroe
        expect(screen.queryByTestId('hero-1')).toBeNull()
        //comprobar el guardado en el localstorage
        expect(localStorage.getItem('favorites')).toBe(JSON.stringify([]))
        // comprobar que se resto el personaje al contador
        expect(screen.getByTestId('favorite-count').textContent).toBe('0')
    })
    
    
})