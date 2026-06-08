import { describe, expect, test, vi } from "vitest";
import { router } from "./app.router";
import { render, screen } from "@testing-library/react";
import { createMemoryRouter, Outlet, RouterProvider, useParams } from "react-router";

vi.mock('@/heroes/layouts/HeroesLayout', () => ({
    HeroesLayout: () => 
    <div data-testid="heroesLayout">
        {/* fundamental para renderizar la ruta hia */}
        <Outlet/>
    </div>
}))

vi.mock('@/heroes/pages/home/HomePage', () => ({
    HomePage: () => <div data-testid="homePage"></div>
}))

//
vi.mock('@/heroes/pages/hero/HeroPage', ()=> ({
    HeroPage: () => {
        const { idSlug = ''} = useParams();
        return(
            <div data-testid="heroPage">
                HeroPage: {idSlug}
            </div>
        )
    }
}))

//mock para el manejo de funciones lazy
vi.mock('@/heroes/pages/search/SearchPage', () => ({
    default: () => <div data-testid="searchPage"></div>
}))



describe('appRouter', () => {
    test('should be configured as expected', () => {
        // console.log(router);
        expect(router.routes).toMatchSnapshot()
        
    })
    test('should render homePage at root path', () => {

        const appRouter = createMemoryRouter(router.routes, {
            initialEntries: ['/']
        })
        render(<RouterProvider router={appRouter}/>)
        screen.debug()
        expect(screen.getByTestId('homePage')).toBeDefined()

    })
    test('should render HeroPage using /:idslug path', () => {
        
        const appRouter = createMemoryRouter(router.routes, {
            initialEntries: ['/heroes/superman']
        })
        render(<RouterProvider router={appRouter}/>)
        screen.debug()
        expect(screen.getByTestId('heroPage').innerHTML).toContain('superman')
    })

    //realizar carga de manera perezosa

    test('should render searchPage at search path', async() => {
        const appRouter = createMemoryRouter(router.routes, {
            initialEntries: ['/search']
        })
        render(<RouterProvider router={appRouter}/>)

        expect(await screen.findByTestId('searchPage')).toBeDefined()

        screen.debug()
    })
    
    test('should redirect to HomePage when is using a unknow routes', () => {
        const appRouter = createMemoryRouter(router.routes, {
            initialEntries: ['/piratemalware']
        })
        render(<RouterProvider router={appRouter}/>)
        screen.debug()
        expect(screen.getByTestId('homePage')).toBeDefined()
    })
    
    
    
})