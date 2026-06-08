import { describe, expect, test, vi } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import { useHeroeSummary } from "./useHeroeSummary";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { PropsWithChildren } from "react";
import { getSummary } from "../actions/get-summary.action";
import type { SummaryInformation } from "../types/summary-information.response";



//MOCK sin usar dependencia de 3ros

vi.mock('../actions/get-summary.action', () => ({
    getSummary: vi.fn()
}))

const mockGetSummaryAction =  vi.mocked(getSummary)


const tanStackCustomProvider = () => {


    const queryClient = new QueryClient({
        defaultOptions: {
            queries: {
                retry: false
            }
        }
    })

    return ({children}:PropsWithChildren) => (
        <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    )
}


describe('useHeroeSummary', () => {
    test('should return the initial state (isLoading)', () => {
        const {result} = renderHook(() => useHeroeSummary(), {
            // el wrapper es un componente que envuelve el hook para proporcionar el contexto necesario, en este caso, el QueryClientProvider de React Query.
            wrapper: tanStackCustomProvider()
        })
        // console.log(result.current);
        expect(result.current.isLoading).toBe(true)
        expect(result.current.data).toBeUndefined()
        expect(result.current.isError).toBe(false)
    })

    test('should return success state with data when the API call success', async () => {
        const mockSummaryData = {
            totalHeroes: 10,
            strongestHero: {
                id: '1',
                name: 'Clark Kent',
            },
            smartestHero: {
                id: '2',
                name: 'Bruce Wayne'
            },
            heroCount: 18,
            villainCount: 7
        } as SummaryInformation

        mockGetSummaryAction.mockResolvedValue(mockSummaryData)

        const {result} = renderHook(() => useHeroeSummary(), {
                // el wrapper es un componente que envuelve el hook para proporcionar el contexto necesario, en este caso, el QueryClientProvider de React Query.
                wrapper: tanStackCustomProvider()
        })

        await waitFor(() => {
            // espera por un x tiempo para comprobar el estado de la prueba
            expect(result.current.isSuccess).toBe(true)
        })

        expect(result.current.isError).toBe(false)
        expect(mockGetSummaryAction).toHaveBeenCalled()
        // expect(mockGetSummaryAction).toHaveBeenCalledWith()
        // console.log(result.current);
        // piner el mock
    })
    test('should return error state when the API calls fails', async () => {
        const mockError = new Error('Failed to fetch summary information')

        mockGetSummaryAction.mockRejectedValue(mockError)

        const {result} = renderHook(() => useHeroeSummary(), {
                // el wrapper es un componente que envuelve el hook para proporcionar el contexto necesario, en este caso, el QueryClientProvider de React Query.
                wrapper: tanStackCustomProvider()
        })
        await waitFor(() => {
            expect(result.current.isError).toBe(true)
        })
        
        // console.log(result);
        expect(result.current.isSuccess).toBe(false)
        expect(result.current.error).toBeDefined()
        expect(mockGetSummaryAction).toHaveBeenCalled()
        
    })
    
    
    
})