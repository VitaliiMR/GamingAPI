import { Router } from "express";
import GenreController from "../Controllers/GenreController";

const router = Router();

router.get("/", GenreController.getAll.bind(GenreController));
router.get("/:id", GenreController.getOne.bind(GenreController));
router.post("/", GenreController.create.bind(GenreController));
router.put("/:id", GenreController.update.bind(GenreController));
router.delete("/:id", GenreController.delete.bind(GenreController));

export default router;