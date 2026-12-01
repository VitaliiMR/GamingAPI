
import { Request, Response } from "express";
import prisma from "../Config/prisma";

class GameController {

    // GET all games
    async getAll(req: Request, res: Response) {
        try {
            const games = await prisma.game.findMany({
                include: {
                    developer: true,
                    genres: {
                        include: { genre: true }
                    },
                    platforms: {
                        include: { platform: true }
                    }
                }
            });

            res.json(games);
        } catch (error) {
            res.status(500).json({ error: "Could not fetch games" });
        }
    }

    // GET one game
    async getOne(req: Request, res: Response) {
        try {
            const id = Number(req.params.id);
            if (!Number.isInteger(id)) return res.status(400).json({ error: "Invalid game id" });

            const game = await prisma.game.findUnique({
                where: { id },
                include: {
                    developer: true,
                    genres: { include: { genre: true } },
                    platforms: { include: { platform: true } }
                }
            });

            if (!game) {
                res.status(404).json({ error: "Game not found" });
                return;
            }

            res.json(game);
        } catch (error) {
            res.status(500).json({ error: "Could not fetch game" });
        }
    }

    // CREATE game
    async create(req: Request, res: Response) {
        try {
            const { title, description, price, releaseDate, developerId, genreIds = [], platformIds = [] } = req.body;

            if (typeof title !== "string" || !title.trim()) return res.status(400).json({ error: "Title is required" });
            if (typeof description !== "string" || !description.trim()) return res.status(400).json({ error: "Description is required" });
            if (typeof price !== "number" || price < 0) return res.status(400).json({ error: "Price must be a positive number" });
            if (!Number.isInteger(developerId)) return res.status(400).json({ error: "Valid developerId is required" });
            if (Number.isNaN(new Date(releaseDate).getTime())) return res.status(400).json({ error: "Valid releaseDate is required" });

            const game = await prisma.game.create({
                data: {
                    title: title.trim(),
                    description: description.trim(),
                    price,
                    releaseDate: new Date(releaseDate),
                    developerId,
                    genres: { create: genreIds.map((genreId: number) => ({ genreId })) },
                    platforms: { create: platformIds.map((platformId: number) => ({ platformId })) }
                }
            });

            return res.status(201).json(game);
        } catch (error: any) {
            if (error.code === "P2003") return res.status(400).json({ error: "Developer, genre or platform does not exist" });
            return res.status(500).json({ error: "Could not create game" });
        }
    }

    // UPDATE game
    async update(req: Request, res: Response) {
        try {
            const id = Number(req.params.id);
            if (!Number.isInteger(id)) return res.status(400).json({ error: "Invalid game id" });
            const { title, description, price, releaseDate, developerId, genreIds, platformIds } = req.body;

            const game = await prisma.game.update({
                where: { id },
                data: {
                    title,
                    description,
                    price,
                    releaseDate: releaseDate ? new Date(releaseDate) : undefined,
                    developerId,
                    ...(genreIds !== undefined ? {
                        genres: {
                            deleteMany: {},
                            create: genreIds.map((genreId: number) => ({ genreId }))
                        }
                    } : {}),
                    ...(platformIds !== undefined ? {
                        platforms: {
                            deleteMany: {},
                            create: platformIds.map((platformId: number) => ({ platformId }))
                        }
                    } : {})
                },
                include: { developer: true, genres: { include: { genre: true } }, platforms: { include: { platform: true } } }
            });

            res.json(game);
        } catch (error: any) {
            if (error.code === "P2025") return res.status(404).json({ error: "Game not found" });
            return res.status(500).json({ error: "Could not update game" });
        }
    }

    // DELETE game
    async delete(req: Request, res: Response) {
        try {
            const id = Number(req.params.id);

            await prisma.game.delete({
                where: { id }
            });

            return res.json({ message: "Game deleted successfully" });
        } catch (error: any) {
            if (error.code === "P2025") return res.status(404).json({ error: "Game not found" });
            return res.status(500).json({ error: "Could not delete game" });
        }
    }
}

export default new GameController();
