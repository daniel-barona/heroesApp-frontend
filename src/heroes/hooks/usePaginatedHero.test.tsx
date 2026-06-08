import { renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, test, vi } from "vitest";
import { usePaginatedHero } from "./usePaginatedHero";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { PropsWithChildren } from "react";
import { getHeroesByPage } from "../actions/get-heroes-by-pages.actions";


vi.mock('../actions/get-heroes-by-pages.actions', () => ({
    getHeroesByPage: vi.fn()
}))

const mockGetHeroesByPageAction = vi.mocked(getHeroesByPage)

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            retry: false
        }
    }
})

const tanStackCustomProvider = () => {
    return ({children}:PropsWithChildren) => (
        <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    )
}

describe('usePaginatedHero', () => {

    beforeEach(() => {
        vi.clearAllMocks()
        queryClient.clear()
    })
    test('should return the initial state (isLoading)', () => {
        const {result} = renderHook(() => usePaginatedHero(1, 6), {
            wrapper: tanStackCustomProvider()
        })
        // console.log(result.current);
        expect(result.current.isLoading).toBe(true)
        expect(result.current.data).toBeUndefined()
        expect(result.current.isError).toBe(false)
    })

    test('should return success information with data when API call succeeds', async () => {
        const mockHeroesData = {
            total:20,
            pages:4,
            heroes: [],
        }
        mockGetHeroesByPageAction.mockResolvedValue(mockHeroesData)
        const {result} = renderHook(() => usePaginatedHero(1, 6), {
            wrapper: tanStackCustomProvider()
        })
        await waitFor(() => {
            expect(result.current.isSuccess).toBe(true)  
        })

        //console.log(result.current);
        expect(result.current.status).toBe('success')
        expect(mockGetHeroesByPageAction).toHaveBeenCalled()
        expect(mockGetHeroesByPageAction).toHaveBeenCalledWith(1, 6, 'all')
        
    })
    

    test('should call getHeroesByPageActions with correct arguments', async () => {
        const mockHeroesData = {
            total:20,
            pages:4,
            heroes: [],
        }
        mockGetHeroesByPageAction.mockResolvedValue(mockHeroesData)
        const {result} = renderHook(() => usePaginatedHero(1, 6, 'heroes'), {
            wrapper: tanStackCustomProvider()
        })
        await waitFor(() => {
            expect(result.current.isSuccess).toBe(true)  
        })

        //console.log(result.current);
        expect(result.current.status).toBe('success')
        expect(mockGetHeroesByPageAction).toHaveBeenCalled()
        expect(mockGetHeroesByPageAction).toHaveBeenCalledWith(1, 6, 'heroes')
        
    })
})