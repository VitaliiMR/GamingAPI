import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
    const developer = await prisma.developer.upsert({
        where: { id: 1 },
        update: {},
        create: { name: "CD Projekt Red", country: "Poland" }
    });
    const genres = await Promise.all([
        prisma.genre.upsert({ where: { name: "RPG" }, update: {}, create: { name: "RPG" } }),
        prisma.genre.upsert({ where: { name: "Adventure" }, update: {}, create: { name: "Adventure" } })
    ]);
    const platforms = await Promise.all([
        prisma.platform.upsert({ where: { name: "PC" }, update: {}, create: { name: "PC" } }),
        prisma.platform.upsert({ where: { name: "PlayStation 5" }, update: {}, create: { name: "PlayStation 5" } })
    ]);

    await prisma.game.upsert({
        where: { id: 1 },
        update: {},
        create: {
            title: "The Witcher 3: Wild Hunt",
            description: "An open-world role-playing adventure.",
            price: 39.99,
            releaseDate: new Date("2015-05-19"),
            developerId: developer.id,
            genres: { create: genres.map((genre) => ({ genreId: genre.id })) },
            platforms: { create: platforms.map((platform) => ({ platformId: platform.id })) }
        }
    });
}

main()
    .then(() => prisma.$disconnect())
    .catch(async (error) => {
        console.error(error);
        await prisma.$disconnect();
        process.exit(1);
    });
