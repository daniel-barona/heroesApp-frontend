import { RouterProvider } from "react-router"
import { router } from "./router/app.router"
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { FavoritesHeroeProvider } from "./heroes/context/favoriteHeroContext"

const queryClient = new QueryClient()

export const HeroesApp = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <FavoritesHeroeProvider>
          <RouterProvider router={router} />
          <ReactQueryDevtools initialIsOpen={false} />
      </FavoritesHeroeProvider>
    </QueryClientProvider>
  )
}

