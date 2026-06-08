import { describe, expect, test } from "vitest";
import { getSummary } from "./get-summary.action";



describe('getSummary', () => {
    test('should fetch summary information and return it completed', async() => {
        const summary = await getSummary();

        console.log(summary);

        // casos de prueba en duro

        expect(summary).toStrictEqual({
            totalHeroes: expect.any(Number),
            strongestHero: expect.objectContaining( {
                id: expect.any(String),
                name: expect.any(String),
                slug: expect.any(String),
                alias: expect.any(String),
                powers: expect.any(Array),
                description: expect.any(String),
                strength: expect.any(Number),
                intelligence: expect.any(Number),
                speed: expect.any(Number),
                durability: expect.any(Number),
                team: expect.any(String),
                image: expect.any(String),
                firstAppearance: expect.any(String),
                status: expect.any(String),
                category: expect.any(String),
                universe: expect.any(String)
            }),
            smartestHero: {
                id: '2',
                name: 'Bruce Wayne',
                slug: 'bruce-wayne',
                alias: 'Batman',
                powers: [
                'Martial arts',
                'Detective skills',
                'Advanced technology',
                'Stealth',
                'Tactical genius'
                ],
                description: 'The Dark Knight of Gotham City, who uses fear as a weapon against crime and corruption.',
                strength: 6,
                intelligence: 10,
                speed: 6,
                durability: 7,
                team: 'Justice League',
                image: '2.jpeg',
                firstAppearance: '1939',
                status: 'Active',
                category: 'Hero',
                universe: 'DC'
            },
            heroCount: 25,
            villainCount: 25
        })
        
    })
})