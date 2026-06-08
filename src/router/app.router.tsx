import { AdminLayout } from "@/admin/layouts/AdminLayout";
import { AdminPage } from "@/admin/pages/AdminPage";
import { HeroesLayout } from "@/heroes/layouts/HeroesLayout";
import { HeroPage } from "@/heroes/pages/hero/HeroPage";
import { HomePage } from "@/heroes/pages/home/HomePage";
import { lazy } from "react";
// import { SearchPage } from "@/heroes/pages/search/SearchPage";
import { createHashRouter, Navigate } from "react-router";

// Lazy load de SearchPage
// eslint-disable-next-line react-refresh/only-export-components
const SearchPage = lazy(() => import("@/heroes/pages/search/SearchPage")) 


export const router = createHashRouter([
    {
        path: '/',
        element: <HeroesLayout />,
        children: [
            {
                index: true,
                element: <HomePage />
            },
            {
                path: '/heroes/:idSlug',
                element: <HeroPage />
            },
            {
                path: '/search',
                element: <SearchPage />
            },
            {
                path: '*',
                element: <Navigate to="/" />
            }
        ],
    },
    {
        path: '/',
        element: <AdminLayout />,
        children: [
            {
                path: '/admin',
                element: <AdminPage />
            },
        ],
    },
])