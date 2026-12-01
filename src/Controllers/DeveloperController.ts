import { Request, Response } from "express";
import prisma from "../Config/prisma";

class DeveloperController {
    async getAll(_req: Request, res: Response) {
        const developers = await prisma.developer.findMany({ include: { games: true } });
        res.json(developers);
    }

    async getOne(req: Request, res: Response) {
        const id = Number(req.params.id);
        if (!Number.isInteger(id)) return res.status(400).json({ error: "Invalid developer id" });

        const developer = await prisma.developer.findUnique({ where: { id }, include: { games: true } });
        if (!developer) return res.status(404).json({ error: "Developer not found" });
        return res.json(developer);
    }

    async create(req: Request, res: Response) {
        const { name, country } = req.body;
        if (typeof name !== "string" || !name.trim()) return res.status(400).json({ error: "Name is required" });

        const developer = await prisma.developer.create({
            data: { name: name.trim(), country: country ? String(country).trim() : null }
        });
        return res.status(201).json(developer);
    }

    async update(req: Request, res: Response) {
        try {
            const data: { name?: string; country?: string | null } = {};
            if (typeof req.body.name === "string") data.name = req.body.name.trim();
            if (req.body.country !== undefined) data.country = req.body.country ? String(req.body.country).trim() : null;

            const developer = await prisma.developer.update({ where: { id: Number(req.params.id) }, data });
            return res.json(developer);
        } catch (error: any) {
            if (error.code === "P2025") return res.status(404).json({ error: "Developer not found" });
            return res.status(500).json({ error: "Could not update developer" });
        }
    }

    async delete(req: Request, res: Response) {
        try {
            await prisma.developer.delete({ where: { id: Number(req.params.id) } });
            return res.status(200).json({ message: "Developer deleted successfully" });
        } catch (error: any) {
            if (error.code === "P2025") return res.status(404).json({ error: "Developer not found" });
            if (error.code === "P2003") return res.status(409).json({ error: "Developer is linked to games" });
            return res.status(500).json({ error: "Could not delete developer" });
        }
    }
}

export default new DeveloperController();