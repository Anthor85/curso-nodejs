import { Router } from "express";
import { AuthMiddleware } from "../middlewares/auth.middleware";
import { ProductsController } from "./controller";
import { ProductService } from "../services";

export class ProductsRoutes {
  static get routes(): Router {
    const router = Router();
    const service = new ProductService();
    const controller = new ProductsController(service);

    // Definir las rutas
    router.get("/", controller.getProducts);

    // Middleware para que sólo usuario autenticado pueda crear
    router.post("/", [AuthMiddleware.validateJWT], controller.createProduct);

    return router;
  }
}
