import { PrismaClient } from '../generated/prisma/client.js'
import { PrismaPg } from '@prisma/adapter-pg'

const connectionString = process.env.DATABASE_URL!
const adapter = new PrismaPg({ connectionString })
const prisma = new PrismaClient({ adapter })

async function seed() {
    try {
        console.log('🌱 Seed des dictionnaires et mots...')

        const themes: Record<string, string[]> = {
            sport: [
                'football', 'basketball', 'tennis', 'natation', 'rugby', 'ski',
                'athlétisme', 'judo', 'escalade', 'cyclisme', 'handball', 'volley',
                'boxe', 'golf', 'surf', 'karaté', 'snowboard', 'yoga'
            ],
            cinema: [
                'acteur', 'actrice', 'réalisateur', 'scène', 'film', 'caméra',
                'montage', 'scénario', 'Oscar', 'festival', 'cinéma', 'comédie',
                'drame', 'thriller', 'horreur', 'animation', 'projection'
            ],
            animaux: [
                'chat', 'chien', 'cheval', 'éléphant', 'lion', 'tigre',
                'lapin', 'ours', 'dauphin', 'singe', 'zèbre', 'girafe',
                'requin', 'baleine', 'loup', 'renard', 'hibou'
            ],
            nourriture: [
                'pomme', 'banane', 'fromage', 'pain', 'poisson', 'riz',
                'chocolat', 'pizza', 'poulet', 'salade', 'pâtes', 'burger',
                'soupe', 'fromage', 'dessert', 'gâteau', 'yaourt'
            ],
            transport: [
                'voiture', 'train', 'avion', 'vélo', 'bateau', 'bus',
                'métro', 'moto', 'tram', 'camion', 'taxi', 'fusée',
                'navire', 'hélicoptère'
            ],
            nature: [
                'soleil', 'pluie', 'montagne', 'mer', 'forêt', 'rivière',
                'océan', 'lac', 'désert', 'volcan', 'île', 'nuage',
                'tempête', 'neige', 'vent'
            ]
        }

        for (const [theme, mots] of Object.entries(themes)) {
            const dictionnaire = await prisma.dictionnaire.upsert({
                where: { nom: theme },
                update: {},
                create: { nom: theme }
            })

            await prisma.mot.createMany({
                data: mots.map(mot => ({
                    mot,
                    dictionnaireId: dictionnaire.id
                })),
                skipDuplicates: true
            })
        }

        const total = await prisma.mot.count()
        console.log(`✅ Seed terminé — ${total} mots en base`)
    } catch (error) {
        console.error('❌ Erreur seed.ts:', error)
    } finally {
        await prisma.$disconnect()
    }
}

seed()
