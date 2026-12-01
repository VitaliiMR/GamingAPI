import { Request, Response } from "express";
import prisma from "../Config/prisma";

class PlatformController {
    async getAll(_req: Request, res: Response) {
        const platforms = await prisma.platform.findMany({ include: { games: { include: { game: true } } } });
        res.json(platforms);
    }

    async getOne(req: Request, res: Response) {
        const id = Number(req.params.id);
        if (!Number.isInteger(id)) return res.status(400).json({ error: "Invalid platform id" });

        const platform = await prisma.platform.findUnique({
            where: { id },
            include: { games: { include: { game: true } } }
        });
        if (!platform) return res.status(404).json({ error: "Platform not found" });
        return res.json(platform);
    }

    async create(req: Request, res: Response) {
        try {
            const platform = await prisma.platform.create({ data: { name: String(req.body.name).trim() } });
            return res.status(201).json(platform);
        } catch (error: any) {
            if (error.code === "P2002") return res.status(409).json({ error: "Platform name already exists" });
            return res.status(500).json({ error: "Could not create platform" });
        }
    }

    async update(req: Request, res: Response) {
        try {
            const platform = await prisma.platform.update({
                where: { id: Number(req.params.id) },
                data: { name: String(req.body.name).trim() }
            });
            return res.json(platform);
        } catch (error: any) {
            if (error.code === "P2025") return res.status(404).json({ error: "Platform not found" });
            if (error.code === "P2002") return res.status(409).json({ error: "Platform name already exists" });
            return res.status(500).json({ error: "Could not update platform" });
        }
    }

    async delete(req: Request, res: Response) {
        try {
            await prisma.platform.delete({ where: { id: Number(req.params.id) } });
            return res.status(200).json({ message: "Platform deleted successfully" });
        } catch (error: any) {
            if (error.code === "P2025") return res.status(404).json({ error: "Platform not found" });
            return res.status(500).json({ error: "Could not delete platform" });
        }
    }
}

export default new PlatformController();