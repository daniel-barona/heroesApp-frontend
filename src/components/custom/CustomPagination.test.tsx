import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { CustomPagination } from "./CustomPagination";
import { MemoryRouter } from "react-router";
import type { PropsWithChildren } from "react";


vi.mock('../ui/button', () => ({
    Button: ({children, ...props}:PropsWithChildren) => (
        <button {...props}>{ children }</button>
    )
}))

const renderWithRouter = ( component: React.ReactElement, initialEntries?: string[]) => {
    return render( 
        //Enviar la paginacion a gusto 
        <MemoryRouter initialEntries={initialEntries}>
            {component}
        </MemoryRouter>
    )
}

describe('CustomPagination', () => {
    test('should render component with defalut values', () => {
        renderWithRouter(<CustomPagination totalPages={5} />)
        screen.debug()
        expect(screen.getByText('Previous')).toBeDefined()
        expect(screen.getByText('Next')).toBeDefined()
    })

    test('should disable previous button when we are at the 1st page', () => {
        renderWithRouter(<CustomPagination totalPages={5} />)

        const previousButton = screen.getByText('Previous')

        screen.debug(previousButton)

        expect(previousButton.getAttributeNames()).toContain('disabled')
    })

    test('should disable next button when we are at the last-one page', () => {
        renderWithRouter(<CustomPagination totalPages={5} />, ['/?page=5'])

        const NextButton = screen.getByText('Next')

        screen.debug(NextButton)

        expect(NextButton.getAttributeNames()).toContain('disabled')
    })

    test('should render the selected page button as default variant when we are on the current page', () => {
        renderWithRouter(<CustomPagination totalPages={10} />, ['/?page=3'])

        const currentPageButton = screen.getByText('3')
        // con el fin de descubrir la difrencia entre sus variantes
        const previousCurrentPageButton = screen.getByText('2')
        screen.debug(currentPageButton)
        screen.debug(previousCurrentPageButton)

        expect(currentPageButton.getAttribute('variant')).toBe('default')
        expect(previousCurrentPageButton.getAttribute('variant')).toBe('outline')
    })

    test('should change for another page when i make a click to a number button', () => {
        renderWithRouter(<CustomPagination totalPages={5} />, ['/?page=3'])
        const currentPageButton = screen.getByText('3')
        // con el fin de descubrir la difrencia entre sus variantes
        const previousCurrentPageButton = screen.getByText('2')
        expect(currentPageButton.getAttribute('variant')).toBe('default')
        expect(previousCurrentPageButton.getAttribute('variant')).toBe('outline')
        fireEvent.click(previousCurrentPageButton)
        //verificar el cambio de las variantes
        screen.debug()
        expect(previousCurrentPageButton.getAttribute('variant')).toBe('default')
        expect(currentPageButton.getAttribute('variant')).toBe('outline')
    })
    
    
    
})