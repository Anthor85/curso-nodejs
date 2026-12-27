import { Router } from "express";
import { CategoryController } from "./controller";
import { envs } from "../../config/envs";
import { AuthMiddleware } from "../middlewares/auth.middleware";
import { CategoryService } from "../services";

export class CategoryRoutes {
  static get routes(): Router {
    const router = Router();
    const service = new CategoryService();
    const controller = new CategoryController(service);

    // Definir las rutas
    router.get("/", controller.getCategories);

    // Middleware para que sólo usuario autenticado pueda crear
    router.post("/", [AuthMiddleware.validateJWT], controller.createCategory);

    return router;
  }
}
