import { Request, Response } from "express";
import prisma from "../Config/prisma";

class GenreController {
    async getAll(_req: Request, res: Response) {
        const genres = await prisma.genre.findMany({ include: { games: { include: { game: true } } } });
        res.json(genres);
    }

    async getOne(req: Request, res: Response) {
        const id = Number(req.params.id);
        if (!Number.isInteger(id)) return res.status(400).json({ error: "Invalid genre id" });

        const genre = await prisma.genre.findUnique({
            where: { id },
            include: { games: { include: { game: true } } }
        });
        if (!genre) return res.status(404).json({ error: "Genre not found" });
        return res.json(genre);
    }

    async create(req: Request, res: Response) {
        try {
            const genre = await prisma.genre.create({ data: { name: String(req.body.name).trim() } });
            return res.status(201).json(genre);
        } catch (error: any) {
            if (error.code === "P2002") return res.status(409).json({ error: "Genre name already exists" });
            return res.status(500).json({ error: "Could not create genre" });
        }
    }

    async update(req: Request, res: Response) {
        try {
            const id = Number(req.params.id);
            const genre = await prisma.genre.update({
                where: { id },
                data: { name: String(req.body.name).trim() }
            });
            return res.json(genre);
        } catch (error: any) {
            if (error.code === "P2025") return res.status(404).json({ error: "Genre not found" });
            if (error.code === "P2002") return res.status(409).json({ error: "Genre name already exists" });
            return res.status(500).json({ error: "Could not update genre" });
        }
    }

    async delete(req: Request, res: Response) {
        try {
            await prisma.genre.delete({ where: { id: Number(req.params.id) } });
            return res.status(200).json({ message: "Genre deleted successfully" });
        } catch (error: any) {
            if (error.code === "P2025") return res.status(404).json({ error: "Genre not found" });
            return res.status(500).json({ error: "Could not delete genre" });
        }
    }
}

export default new GenreController();