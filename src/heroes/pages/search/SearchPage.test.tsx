import { render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, test, vi } from "vitest";
import SearchPage from "./SearchPage";
import { MemoryRouter } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { searchHeroAction } from "@/heroes/actions/search.hero.action";
import type { Hero } from "@/heroes/types/hero-interface";



const queryClient = new QueryClient

vi.mock('@/heroes/actions/search.hero.action')

const mockSearchHeroesAction = vi.mocked(searchHeroAction)



vi.mock('@/components/custom/CustomJumbotron', () => ({
    CustomJumbotron: () => <div data-testid="custom-jumbotron"></div>
}))

vi.mock('./ui/SearchControls', () => ({
    SearchControls: () => <div data-testid="search-controls"></div>
}))

vi.mock('@/heroes/components/HeroGrid', () => ({
    HeroGrid: ({heroes} : {heroes: Hero[]}) => 
    <div data-testid="hero-grid">
        {
            heroes.map(hero => (
                <div key={hero.id}>{hero.name}</div>
            ))
        }
    </div>
}))

const renderSearchPage = (initialEntries: string[] = ['/']) => {
    return render(
        <MemoryRouter initialEntries={initialEntries}>
            <QueryClientProvider client={queryClient}>
                <SearchPage/>
            </QueryClientProvider>
        </MemoryRouter>
    )
}

describe('SearchPage', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })
    test('should render SeacrhPage with default values', () => {
        const{container} = renderSearchPage()
        expect(mockSearchHeroesAction).toHaveBeenCalledWith(expect.objectContaining({
            name: undefined,
            strength: undefined,
        }))
        expect(container).toMatchSnapshot()
    })
    test('should call SearchAction with new parameter (name)', () => {
        const{container} = renderSearchPage(['/search?name=superman'])
        expect(mockSearchHeroesAction).toHaveBeenCalledWith(expect.objectContaining({
            name: 'superman',
            strength: undefined,
        }))
        expect(container).toMatchSnapshot()
    })
    test('should call SearchAction with new parameter (stength)', () => {
        const{container} = renderSearchPage(['/search?strength=6'])
        expect(mockSearchHeroesAction).toHaveBeenCalledWith(expect.objectContaining({
            name: undefined,
            strength: 6,
        }))
        expect(container).toMatchSnapshot()
    })
    test('should call SearchAction with new parameter (both)', () => {
        const{container} = renderSearchPage(['/search?strength=10&name=superman'])
        expect(mockSearchHeroesAction).toHaveBeenCalledWith(expect.objectContaining({
            name: 'superman',
            strength: 10,
        }))
        expect(container).toMatchSnapshot()
    })
    test('should render herogrid with search results (data)', async() => {
        const mockHeroes = [
            {id: '1', name: 'Clark Kent'} as unknown as Hero,
            {id: '2', name: 'Bruce Wayne'} as unknown as Hero
        ]

        mockSearchHeroesAction.mockResolvedValue(mockHeroes)
        renderSearchPage()

        await waitFor(() => {
            expect(screen.getByText('Clark Kent')).toBeDefined()
            expect(screen.getByText('Bruce Wayne')).toBeDefined()
            screen.debug(screen.getByTestId('hero-grid'))
        })
    })
    
})