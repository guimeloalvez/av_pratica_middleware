import { Router } from "express";
import { jogoController } from "../controllers/jogo.controller.js";
import { ensureAuth } from "../middleware/authmiddleware.js";

export const jogoRouter = Router();

jogoRouter.use(ensureAuth);
jogoRouter.get("/", jogoController.getAll);
jogoRouter.post("/", jogoController.create);
