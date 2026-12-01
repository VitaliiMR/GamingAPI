import { Router } from "express";
import PlatformController from "../Controllers/PlatformController";

const router = Router();

router.get("/", PlatformController.getAll.bind(PlatformController));
router.get("/:id", PlatformController.getOne.bind(PlatformController));
router.post("/", PlatformController.create.bind(PlatformController));
router.put("/:id", PlatformController.update.bind(PlatformController));
router.delete("/:id", PlatformController.delete.bind(PlatformController));

export default router;