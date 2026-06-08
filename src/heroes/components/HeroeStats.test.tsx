import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, test, vi } from "vitest";
import { HeroeStats } from "./HeroeStats";
import { useHeroeSummary } from "../hooks/useHeroeSummary";
import { FavoritesHeroeProvider } from "../context/favoriteHeroContext";
import type { SummaryInformation } from "../types/summary-information.response";



vi.mock('../hooks/useHeroeSummary')

const useHeroeSummaryMock = vi.mocked(useHeroeSummary)

const mockHero = {
    "id": "1",
    "name": "Clark Kent",
    "slug": "clark-kent",
    "alias": "Superman",
    "powers": [
        "Super strength",
        "Flight",
        "Heat vision",
        "X-ray vision",
        "Invulnerability",
        "Super speed"
    ],
    "description": "The Last Son of Krypton, protector of Earth and symbol of hope for all humanity.",
    "strength": 10,
    "intelligence": 8,
    "speed": 9,
    "durability": 10,
    "team": "Justice League",
    "image": "1.jpeg",
    "firstAppearance": "1938",
    "status": "Active",
    "category": "Hero",
    "universe": "DC"
}

const mockSummaryData = {
    "totalHeroes": 25,
    "strongestHero": {
        "id": "1",
        "name": "Clark Kent",
        "slug": "clark-kent",
        "alias": "Superman",
        "powers": [
            "Super strength",
            "Flight",
            "Heat vision",
            "X-ray vision",
            "Invulnerability",
            "Super speed"
        ],
        "description": "The Last Son of Krypton, protector of Earth and symbol of hope for all humanity.",
        "strength": 10,
        "intelligence": 8,
        "speed": 9,
        "durability": 10,
        "team": "Justice League",
        "image": "1.jpeg",
        "firstAppearance": "1938",
        "status": "Active",
        "category": "Hero",
        "universe": "DC"
    },
    "smartestHero": {
        "id": "2",
        "name": "Bruce Wayne",
        "slug": "bruce-wayne",
        "alias": "Batman",
        "powers": [
            "Martial arts",
            "Detective skills",
            "Advanced technology",
            "Stealth",
            "Tactical genius"
        ],
        "description": "The Dark Knight of Gotham City, who uses fear as a weapon against crime and corruption.",
        "strength": 6,
        "intelligence": 10,
        "speed": 6,
        "durability": 7,
        "team": "Justice League",
        "image": "2.jpeg",
        "firstAppearance": "1939",
        "status": "Active",
        "category": "Hero",
        "universe": "DC"
    },
    "heroCount": 18,
    "villainCount": 7
}


const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            retry: false
        }
    }
})

beforeEach(() => {
    localStorage.clear()
})

const renderHeroStats = (mockData?: Partial<SummaryInformation>) => {

    if (mockData) {
        useHeroeSummaryMock.mockReturnValue({
            data: mockData,
        } as unknown as ReturnType<typeof useHeroeSummary>)
    } else {
        useHeroeSummaryMock.mockReturnValue({
            data: undefined,
        } as unknown as ReturnType<typeof useHeroeSummary>)
    }

    return render(
        <QueryClientProvider client={queryClient}>
            <FavoritesHeroeProvider>
                <HeroeStats />
            </FavoritesHeroeProvider>
        </QueryClientProvider>
    )
}

describe('HeroeStats components', () => {
    test('should render component with default values', () => {
        const {container} = renderHeroStats()
       // screen.debug()

        expect(screen.getByText('Loading for your hero')).toBeDefined()
        expect(container).toMatchSnapshot()
    })
    test('should render HeroStats with mock information', () => {
        const {container} = renderHeroStats(mockSummaryData)
        //comprobar contenido renderizado
        //screen.debug()
        expect(container).toMatchSnapshot()
        expect(screen.getByText('Total Characters')).toBeDefined()
    })
    test('should change the percentage of favorites when a hero is add or remove from the list', () => {
        localStorage.setItem('favorites', JSON.stringify([mockHero]))
        const {container} = renderHeroStats(mockSummaryData)
        expect(container).toMatchSnapshot()
        //screen.debug()
        const favoritePercentageElement = screen.getByTestId('favorite-percentage')
        expect(favoritePercentageElement.innerHTML).toContain('4')

    })
    
})