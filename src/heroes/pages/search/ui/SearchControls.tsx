/* eslint-disable react-hooks/refs */
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import { Search, Filter, SortAsc, Grid, Plus } from "lucide-react"
import { useState, useEffect, useMemo } from "react"
import { useSearchParams } from "react-router"
import {
    Accordion,
    AccordionContent,
    AccordionItem,
} from "@/components/ui/accordion"
import {
    Combobox,
    ComboboxInput,
    ComboboxValue,
    ComboboxContent,
    ComboboxList,
    ComboboxItem,
    ComboboxEmpty,
    useComboboxAnchor,
} from "@/components/ui/combobox"
import type { Hero } from "@/heroes/types/hero-interface"

export const SearchControls = ({ heroes = [] }: { heroes?: Hero[] }) => {
    const [searchParams, setSearchParams] = useSearchParams()
    const getDisplayQuery = (raw: string) => {
        if (!raw) return ''
        const lowered = raw.toLowerCase()
        return lowered.charAt(0).toUpperCase() + lowered.slice(1)
    }

    const [query, setQuery] = useState(() => getDisplayQuery(searchParams.get('name') ?? ''))

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setQuery(getDisplayQuery(searchParams.get('name') ?? ''))
    }, [searchParams])

    const activeAcordion = searchParams.get('active-accordion') ?? ''

    const selectstrength = Number(searchParams.get('strength') ?? '0')
    const anchorTeam = useComboboxAnchor()
    const anchorCategory = useComboboxAnchor()
    const anchorUniverse = useComboboxAnchor()
    const anchorStatus = useComboboxAnchor()

    const teams = useMemo(() => {
        const set = new Set(heroes.map(h => h.team).filter(Boolean))
        return ['', ...Array.from(set).sort()]
    }, [heroes])

    const categories = useMemo(() => {
        const set = new Set(heroes.map(h => h.category).filter(Boolean))
        return ['', ...Array.from(set).sort()]
    }, [heroes])

    const universes = useMemo(() => {
        const set = new Set(heroes.map(h => h.universe).filter(Boolean))
        return ['', ...Array.from(set).sort()]
    }, [heroes])

    const statuses = useMemo(() => {
        const set = new Set(heroes.map(h => h.status).filter(Boolean))
        return ['', ...Array.from(set).sort()]
    }, [heroes])

    const setQueryParams = (name: string, value: string | null) => {
        const nextParams = new URLSearchParams(searchParams)

        if (value) {
            nextParams.set(name, value)
        } else {
            nextParams.delete(name)
        }

        setSearchParams(nextParams)
    }

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter') {
            const value = query.trim()
            setQueryParams('name', value)
            setQuery('')
        }
    }
    return (
        <>
            <div className="flex flex-col lg:flex-row gap-4 mb-8">
                {/* Search */}
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <Input
                        placeholder="Search heroes, villains, powers, teams..."
                        className="pl-12 h-12 text-lg bg-white"
                        value={query}
                        onChange={event => setQuery(event.target.value)}
                        onKeyDown={handleKeyDown}
                    />
                </div>

                {/* Action buttons */}
                <div className="flex gap-2">
                    <Button variant="outline" className="h-12 bg-transparent"
                    onClick={() => {
                        if (activeAcordion === 'advanced-filters') {
                            setSearchParams((prev) => {
                                const next = new URLSearchParams(prev)
                                next.delete('active-accordion')
                                return next
                            })
                            return
                        }
                        setQueryParams('active-accordion', 'advanced-filters')
                    }}>
                    <Filter className="h-4 w-4 mr-2" />
                    Filters
                    </Button>

                    <Button variant="outline" className="h-12 bg-transparent">
                    <SortAsc className="h-4 w-4 mr-2" />
                    Sort by Name
                    </Button>

                    <Button variant="outline" className="h-12 bg-transparent">
                    <Grid className="h-4 w-4" />
                    </Button>

                    <Button className="h-12">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Character
                    </Button>
                </div>
            </div>
                {/* Advance Filter  */}
            <Accordion type="single" collapsible value={activeAcordion} data-testid="accordion">
            <AccordionItem value="advanced-filters">
                <AccordionContent>
                <div className="bg-white rounded-lg p-6 mb-8 shadow-sm border">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold">Advanced Filters</h3>
                    <Button variant="ghost" onClick={() => {
                        setSearchParams((prev) => {
                            const next = new URLSearchParams(prev)
                            next.delete('team')
                            next.delete('category')
                            next.delete('universe')
                            next.delete('status')
                            next.delete('strength')
                            return next
                        })
                    }}>Clear All</Button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="space-y-2">
                    <label className="text-sm font-medium">Team</label>
                    <Combobox value={searchParams.get('team') ?? ''} onValueChange={v => setQueryParams('team', v)}>
                        <div ref={anchorTeam}>
                            <ComboboxInput placeholder="All teams" showClear ><ComboboxValue /></ComboboxInput>
                            <ComboboxContent anchor={anchorTeam.current}>
                                <ComboboxList>
                                    {teams.map(t => (
                                        <ComboboxItem key={t || 'all'} value={t}>{t || 'All teams'}</ComboboxItem>
                                    ))}
                                </ComboboxList>
                                <ComboboxEmpty>No results.</ComboboxEmpty>
                            </ComboboxContent>
                        </div>
                    </Combobox>
                    </div>

                    <div className="space-y-2">
                    <label className="text-sm font-medium">Category</label>
                    <Combobox value={searchParams.get('category') ?? ''} onValueChange={v => setQueryParams('category', v)}>
                        <div ref={anchorCategory}>
                            <ComboboxInput placeholder="All categories" showClear ><ComboboxValue /></ComboboxInput>
                            <ComboboxContent anchor={anchorCategory.current}>
                                <ComboboxList>
                                    {categories.map(c => (
                                        <ComboboxItem key={c || 'all'} value={c}>{c || 'All categories'}</ComboboxItem>
                                    ))}
                                </ComboboxList>
                                <ComboboxEmpty>No results.</ComboboxEmpty>
                            </ComboboxContent>
                        </div>
                    </Combobox>
                    </div>

                    <div className="space-y-2">
                    <label className="text-sm font-medium">Universe</label>
                    <Combobox value={searchParams.get('universe') ?? ''} onValueChange={v => setQueryParams('universe', v)}>
                        <div ref={anchorUniverse}>
                            <ComboboxInput placeholder="All universes" showClear ><ComboboxValue /></ComboboxInput>
                            <ComboboxContent anchor={anchorUniverse.current}>
                                <ComboboxList>
                                    {universes.map(u => (
                                        <ComboboxItem key={u || 'all'} value={u}>{u || 'All universes'}</ComboboxItem>
                                    ))}
                                </ComboboxList>
                                <ComboboxEmpty>No results.</ComboboxEmpty>
                            </ComboboxContent>
                        </div>
                    </Combobox>
                    </div>

                    <div className="space-y-2">
                    <label className="text-sm font-medium">Status</label>
                    <Combobox value={searchParams.get('status') ?? ''} onValueChange={v => setQueryParams('status', v)}>
                        <div ref={anchorStatus}>
                            <ComboboxInput placeholder="All statuses" showClear ><ComboboxValue /></ComboboxInput>
                            <ComboboxContent anchor={anchorStatus.current}>
                                <ComboboxList>
                                    {statuses.map(s => (
                                        <ComboboxItem key={s || 'all'} value={s}>{s || 'All statuses'}</ComboboxItem>
                                    ))}
                                </ComboboxList>
                                <ComboboxEmpty>No results.</ComboboxEmpty>
                            </ComboboxContent>
                        </div>
                    </Combobox>
                    </div>
                </div>
                <div className="mt-4">
                    <label className="text-sm font-medium">Minimum Strength: {selectstrength}/10</label>
                    <Slider value={[selectstrength]} 
                    onValueChange={value => setQueryParams('strength', value[0].toString())}
                    max={10} step={1} />
                </div>
                </div>
                </AccordionContent>
            </AccordionItem>
            </Accordion>
            
        </>
    )
}

