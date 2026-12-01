
import { Router } from "express";
import GameController from "../Controllers/GameController";

const router = Router();

router.get("/", GameController.getAll.bind(GameController));
router.get("/:id", GameController.getOne.bind(GameController));
router.post("/", GameController.create.bind(GameController));
router.put("/:id", GameController.update.bind(GameController));
router.delete("/:id", GameController.delete.bind(GameController));

export default router;
