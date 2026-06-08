import { CustomJumbotron } from "@/components/custom/CustomJumbotron"
import { HeroeStats } from "@/heroes/components/HeroeStats"
import { SearchControls } from "./ui/SearchControls"
import { CustomBreadcrumbs } from "@/components/custom/CustomBreadcrumbs"
import { useQuery } from "@tanstack/react-query"
import { useSearchParams } from "react-router"
import { searchHeroAction } from "@/heroes/actions/search.hero.action"
import { getHeroesByPage } from "@/heroes/actions/get-heroes-by-pages.actions"
import { HeroGrid } from "@/heroes/components/HeroGrid"


export const SearchPage = () => {
  
  const [searchParams] = useSearchParams();

  const name = searchParams.get('name') ?? undefined;
  const strength = searchParams.get('strength') ?? undefined;
  const team = searchParams.get('team') ?? undefined;
  const category = searchParams.get('category') ?? undefined;
  const universe = searchParams.get('universe') ?? undefined;
  const status = searchParams.get('status') ?? undefined;

  const { data: heroes = [] } = useQuery({
    queryKey: ['search', { name, strength, team, category, universe, status }],
    queryFn: () => searchHeroAction({ name, strength: strength ? Number(strength) : undefined, team, category, universe, status }),
    staleTime: 1000 * 60 * 5, // 5 minutos
  });

  const { data: allHeroesResp } = useQuery({
    queryKey: ['allHeroes'],
    queryFn: () => getHeroesByPage(1, 1000, 'all'),
    staleTime: 1000 * 60 * 60, // 1 hora
  })

  return (
    <>

      

      <CustomJumbotron
                title="Comics War"
                description="Search for your favorite superheroes and villains"
      />

      <CustomBreadcrumbs currentPage="search"/>


      <HeroeStats />

      

        {/* Search Controls and Advanced Filters */}
        <SearchControls heroes={allHeroesResp?.heroes ?? []} />

        {/* Search Results */}
        <HeroGrid heroes={heroes} />
    </>
  )
}

export default SearchPage
