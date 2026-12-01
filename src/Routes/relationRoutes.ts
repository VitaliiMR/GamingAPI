import { Router } from "express";
import RelationController from "../Controllers/RelationController";

const router = Router();

router.get("/game-genres", RelationController.getAllGameGenres.bind(RelationController));
router.get("/game-genres/:gameId/:genreId", RelationController.getGameGenre.bind(RelationController));
router.post("/game-genres", RelationController.createGameGenre.bind(RelationController));
router.put("/game-genres/:gameId/:genreId", RelationController.updateGameGenre.bind(RelationController));
router.delete("/game-genres/:gameId/:genreId", RelationController.deleteGameGenre.bind(RelationController));

router.get("/game-platforms", RelationController.getAllGamePlatforms.bind(RelationController));
router.get("/game-platforms/:gameId/:platformId", RelationController.getGamePlatform.bind(RelationController));
router.post("/game-platforms", RelationController.createGamePlatform.bind(RelationController));
router.put("/game-platforms/:gameId/:platformId", RelationController.updateGamePlatform.bind(RelationController));
router.delete("/game-platforms/:gameId/:platformId", RelationController.deleteGamePlatform.bind(RelationController));

export default router;
