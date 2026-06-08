import { describe, expect, test } from "vitest";
import { getHeroByName } from "./get-hero-by-name";


describe('getHeroByName', () => {
    test('should fetch hero data and return it with the complete info(image url)', async() => {
        const result = await getHeroByName('clark-kent')

        //console.log(result);
        expect(result.image).toContain('http')
        expect(result).toStrictEqual({
            id: '1',
            name: 'Clark Kent',
            slug: 'clark-kent',
            alias: 'Superman',
            powers: [
                'Super strength',
                'Flight',
                'Heat vision',
                'X-ray vision',
                'Invulnerability',
                'Super speed'
            ],
            description: 'The Last Son of Krypton, protector of Earth and symbol of hope for all humanity.',
            strength: 10,
            intelligence: 8,
            speed: 9,
            durability: 10,
            team: 'Justice League',
            image: 'http://localhost:3001/images/1.jpeg',
            firstAppearance: '1938',
            status: 'Active',
            category: 'Hero',
            universe: 'DC'
        })  
    })
    test('should throw an error if the hero is not found', async() => {
        const ErrorSearch = 'Clark-Kent234213'
        
        const result = await getHeroByName(ErrorSearch).catch((error) => {
            expect(error).toBeDefined();
            console.log(error.message);
            expect(error.message).toContain('404')
        })

        expect(result).toBeUndefined();
    })
})