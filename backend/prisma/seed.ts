import { PrismaClient } from '../generated/prisma/client.js'
import { PrismaPg } from '@prisma/adapter-pg'

const connectionString = process.env.DATABASE_URL!
const adapter = new PrismaPg({ connectionString })
const prisma = new PrismaClient({ adapter })

async function seed() {
    try {
        const themes = {
            sport: ['football', 'basketball', 'tennis', 'natation', 'rugby', 'ski', 'athlétisme', 'judo', 'escalade', 'cyclisme'],
            cinema: ['acteur', 'scène', 'réalisateur', 'film', 'bande', 'caméra', 'Oscar', 'projection', 'comédie', 'drame'],
            animaux: ['chat', 'chien', 'cheval', 'éléphant', 'lion', 'tigre', 'lapin', 'ours', 'dauphin', 'singe'],
            nourriture: ['pomme', 'banane', 'fromage', 'pain', 'poisson', 'riz', 'chocolat', 'pizza', 'poulet', 'salade'],
            transport: ['voiture', 'train', 'avion', 'vélo', 'bateau', 'bus', 'métro', 'moto', 'tram', 'camion'],
            random: ['soleil', 'pluie', 'montagne', 'mer', 'forêt', 'étoile', 'lune', 'nuage', 'vent', 'feu']
        }

        console.log('Création des dictionnaires et mots...')

        for (const theme in themes) {
            const dictionnaire = await prisma.dictionnaire.upsert({
                where: { nom: theme },
                update: {},
                create: { nom: theme }
            })

            for (const mot of themes[theme]) {
                await prisma.mot.upsert({
                    where: { mot },
                    update: {},
                    create: {
                        mot,
                        dictionnaireId: dictionnaire.id
                    }
                })
            }
        }

        // =====================
        // Créer les cartes
        // =====================
        console.log('Création des cartes...')

        const allMots = await prisma.mot.findMany()

        const shuffled = allMots.sort(() => 0.5 - Math.random())

        for (let i = 0; i < shuffled.length; i += 5) {
            const carteMots = shuffled.slice(i, i + 5)

            if (carteMots.length === 5) {
                await prisma.carte.create({
                    data: {
                        mots: {
                            connect: carteMots.map(m => ({ id: m.id }))
                        }
                    }
                })
            }
        }

        console.log('Seeder terminé avec succès 🎉')
    } catch (error) {
        console.error('Erreur seed.ts:', error)
    } finally {
        await prisma.$disconnect()
    }
}

seed()
