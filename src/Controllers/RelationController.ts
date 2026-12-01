import { Request, Response } from "express";
import prisma from "../Config/prisma";

class RelationController {
    async getAllGameGenres(_req: Request, res: Response) {
        res.json(await prisma.gameGenre.findMany({ include: { game: true, genre: true } }));
    }

    async getGameGenre(req: Request, res: Response) {
        const gameId = Number(req.params.gameId);
        const genreId = Number(req.params.genreId);
        const relation = await prisma.gameGenre.findUnique({ where: { gameId_genreId: { gameId, genreId } }, include: { game: true, genre: true } });
        if (!relation) return res.status(404).json({ error: "Game genre relation not found" });
        return res.json(relation);
    }

    async createGameGenre(req: Request, res: Response) {
        try {
            const { gameId, genreId } = req.body;
            const relation = await prisma.gameGenre.create({ data: { gameId, genreId } });
            return res.status(201).json(relation);
        } catch (error: any) {
            if (error.code === "P2002") return res.status(409).json({ error: "Relation already exists" });
            if (error.code === "P2003") return res.status(400).json({ error: "Game or genre does not exist" });
            return res.status(500).json({ error: "Could not create relation" });
        }
    }

    async updateGameGenre(req: Request, res: Response) {
        const oldGameId = Number(req.params.gameId);
        const oldGenreId = Number(req.params.genreId);
        const { gameId, genreId } = req.body;
        try {
            await prisma.gameGenre.delete({ where: { gameId_genreId: { gameId: oldGameId, genreId: oldGenreId } } });
            const relation = await prisma.gameGenre.create({ data: { gameId, genreId } });
            return res.json(relation);
        } catch (error: any) {
            if (error.code === "P2025") return res.status(404).json({ error: "Game genre relation not found" });
            if (error.code === "P2002") return res.status(409).json({ error: "Relation already exists" });
            return res.status(400).json({ error: "Could not update relation" });
        }
    }

    async deleteGameGenre(req: Request, res: Response) {
        try {
            await prisma.gameGenre.delete({ where: { gameId_genreId: { gameId: Number(req.params.gameId), genreId: Number(req.params.genreId) } } });
            return res.json({ message: "Game genre relation deleted successfully" });
        } catch (error: any) {
            if (error.code === "P2025") return res.status(404).json({ error: "Game genre relation not found" });
            return res.status(500).json({ error: "Could not delete relation" });
        }
    }

    async getAllGamePlatforms(_req: Request, res: Response) {
        res.json(await prisma.gamePlatform.findMany({ include: { game: true, platform: true } }));
    }

    async getGamePlatform(req: Request, res: Response) {
        const gameId = Number(req.params.gameId);
        const platformId = Number(req.params.platformId);
        const relation = await prisma.gamePlatform.findUnique({ where: { gameId_platformId: { gameId, platformId } }, include: { game: true, platform: true } });
        if (!relation) return res.status(404).json({ error: "Game platform relation not found" });
        return res.json(relation);
    }

    async createGamePlatform(req: Request, res: Response) {
        try {
            const { gameId, platformId } = req.body;
            const relation = await prisma.gamePlatform.create({ data: { gameId, platformId } });
            return res.status(201).json(relation);
        } catch (error: any) {
            if (error.code === "P2002") return res.status(409).json({ error: "Relation already exists" });
            if (error.code === "P2003") return res.status(400).json({ error: "Game or platform does not exist" });
            return res.status(500).json({ error: "Could not create relation" });
        }
    }

    async updateGamePlatform(req: Request, res: Response) {
        const oldGameId = Number(req.params.gameId);
        const oldPlatformId = Number(req.params.platformId);
        const { gameId, platformId } = req.body;
        try {
            await prisma.gamePlatform.delete({ where: { gameId_platformId: { gameId: oldGameId, platformId: oldPlatformId } } });
            const relation = await prisma.gamePlatform.create({ data: { gameId, platformId } });
            return res.json(relation);
        } catch (error: any) {
            if (error.code === "P2025") return res.status(404).json({ error: "Game platform relation not found" });
            if (error.code === "P2002") return res.status(409).json({ error: "Relation already exists" });
            return res.status(400).json({ error: "Could not update relation" });
        }
    }

    async deleteGamePlatform(req: Request, res: Response) {
        try {
            await prisma.gamePlatform.delete({ where: { gameId_platformId: { gameId: Number(req.params.gameId), platformId: Number(req.params.platformId) } } });
            return res.json({ message: "Game platform relation deleted successfully" });
        } catch (error: any) {
            if (error.code === "P2025") return res.status(404).json({ error: "Game platform relation not found" });
            return res.status(500).json({ error: "Could not delete relation" });
        }
    }
}

export default new RelationController();
