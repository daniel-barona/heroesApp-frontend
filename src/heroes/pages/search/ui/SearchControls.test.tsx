import { fireEvent, render, screen} from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, test } from "vitest";
import { SearchControls } from "./SearchControls";


if (typeof window.ResizeObserver === 'undefined') {
    class ResizeObserver {
        observe() {}
        unobserve() {}
        disconnect() {}
    }
    window.ResizeObserver = ResizeObserver
}


const renderSearchControls = (initialEntries: string[] =['/']) => {
    return render(
        <MemoryRouter initialEntries={initialEntries}>
            <SearchControls />
        </MemoryRouter>
    )
}
describe('SearchControls', () => {
    test('should render SearchControls with default values', () => {
        const {container} = renderSearchControls()
        expect(container).toMatchSnapshot()
        //screen.debug() 
    })

    test('should set input value when searchParamName is set', async() => {
        renderSearchControls(['/?name=batman'])
        const input = screen.getByPlaceholderText(
            'Search heroes, villains, powers, teams...'
            );
        expect(input.getAttribute('value')).toBe('Batman');
    })
    test('should change params when input is changed and enter is pressed', () => {
        renderSearchControls(['/?name=batman'])
        const input = screen.getByPlaceholderText(
            'Search heroes, villains, powers, teams...'
            );
        expect(input.getAttribute('value')).toBe('Batman');
        fireEvent.change(input, {target: {value: 'superman'}})
        screen.debug(input)
        expect(input.getAttribute('value')).toBe('superman');
    })
    test('should change params strength when slider is moved', () => {
        // Hay que activar la funcion de ActiveArcordion
        renderSearchControls(['/?name=batman&active-accordion=advanced-filters'])

        const slider = screen.getByRole('slider')

        //screen.debug(slider)

        expect(slider.getAttribute('aria-valuenow')).toBe('0')

        // Disaparar un evento
        fireEvent.keyDown(slider, { key: 'ArrowRight' });
        screen.debug(slider)
        expect(slider.getAttribute('aria-valuenow')).toBe('1')
    })

    test('should active the accordion when its function is set', () => {
        renderSearchControls(['/?name=batman&active-accordion=advanced-filters'])
        const accordion = screen.getByTestId('accordion');
        const accordionState = accordion.querySelector('div')
        if (accordionState) {
            screen.debug(accordionState)
        }
        expect(accordionState?.getAttribute('data-state')).toBe('open')
    })
    
    
    
    
})