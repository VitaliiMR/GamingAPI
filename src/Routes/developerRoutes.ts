import { Router } from "express";
import DeveloperController from "../Controllers/DeveloperController";

const router = Router();

router.get("/", DeveloperController.getAll.bind(DeveloperController));
router.get("/:id", DeveloperController.getOne.bind(DeveloperController));
router.post("/", DeveloperController.create.bind(DeveloperController));
router.put("/:id", DeveloperController.update.bind(DeveloperController));
router.delete("/:id", DeveloperController.delete.bind(DeveloperController));

export default router;