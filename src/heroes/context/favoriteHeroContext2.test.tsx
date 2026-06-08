import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, test, vi } from "vitest";
import { FavoritesHeroeContext, FavoritesHeroeProvider } from "./favoriteHeroContext";
import { use } from "react";
import type { Hero } from "../types/hero-interface";


const mockHero = {
    id: 1,
    name: 'Batman',
} as unknown as Hero


//mock global localstorage

const localStorageMock = {
    getItem: vi.fn(),
    setItem: vi.fn(),
    clear: vi.fn()
}

// sobreescribiendo el localstorage del navegador con el mock para poder testearlo
Object.defineProperty(window, 'localStorage', {
    value: localStorageMock
})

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
        vi.clearAllMocks()
        // limpiar el localstorage antes de cada prueba
    })

    test('should add heroe to favorite when toggle-favorite is call', () => {
        renderContextVariable()
        const buttonFavorite = screen.getByTestId('toggle-favorite')
        fireEvent.click(buttonFavorite)

        //screen.debug()
        expect(screen.getByTestId('is-favorite').textContent).toBe('true')
        //probar el heroe
        expect(screen.getByTestId('hero-1').textContent).toBe('Batman')
        //comprobar el guardado en el localstorage
        expect(localStorageMock.setItem).toHaveBeenCalledWith('favorites', "[{\"id\":1,\"name\":\"Batman\"}]")
        // comprobar el +1
        expect(screen.getByTestId('favorite-count').textContent).toBe('1')
    })

    test('should remove heroe from favorites when toggle-favorite is call', () => {
        localStorageMock.getItem.mockReturnValue(JSON.stringify([mockHero]))     
        renderContextVariable()
        //comprobar estado
        //screen.debug()
        const buttonFavorite = screen.getByTestId('toggle-favorite')
        fireEvent.click(buttonFavorite)
        //comprobar estado despues de quitar el heroe
        //screen.debug()
        expect(screen.getByTestId('is-favorite').textContent).toBe('false')
        //probar el heroe
        expect(screen.queryByTestId('hero-1')).toBeNull()
        //comprobar el guardado en el localstorage
        expect(localStorageMock.setItem).toHaveBeenCalledWith('favorites', "[]")
        // comprobar que se resto el personaje al contador
        expect(screen.getByTestId('favorite-count').textContent).toBe('0')
    })
    
    
})