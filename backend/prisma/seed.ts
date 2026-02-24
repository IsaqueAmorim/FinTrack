import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
    // Mock default user to attach categories (since our relationships require a User)
    const user = await prisma.user.upsert({
        where: { email: 'demo@fintrack.com' },
        update: {},
        create: {
            name: 'Demo User',
            email: 'demo@fintrack.com',
            password: 'password123',
        },
    })

    // List of default categories to populate
    const defaultCategories = [
        { name: 'Salário', type: 'income' },
        { name: 'Freelance', type: 'income' },
        { name: 'Investimentos', type: 'income' },
        { name: 'Moradia', type: 'expense' },
        { name: 'Alimentação', type: 'expense' },
        { name: 'Transporte', type: 'expense' },
        { name: 'Lazer', type: 'expense' },
        { name: 'Compras', type: 'expense' },
    ]

    for (const cat of defaultCategories) {
        // Upsert avoids duplicating if run multiple times
        await prisma.category.create({
            data: {
                name: cat.name,
                type: cat.type,
                userId: user.id
            }
        })
    }

    console.log('Seed executed successfully!')
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
