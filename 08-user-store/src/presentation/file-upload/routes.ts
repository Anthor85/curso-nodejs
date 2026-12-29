import { Router } from "express";
import { FileUploadController } from "./controller";
import { FileUploadService } from "../services";
import { FileUploadMiddleware } from "../middlewares/file-upload.middleware";
import { TypeMiddleware } from "../middlewares/type.middleware";

export class FileUploadRoutes {
  static get routes(): Router {
    const validTypes = ["users", "products", "categories"];
    const router = Router();
    const service = new FileUploadService();
    const controller = new FileUploadController(service);

    //Middleware, se ejecuta siempre
    router.use(FileUploadMiddleware.containFiles);
    router.use(TypeMiddleware.validTypes(validTypes));

    // Definir las rutas api/upload/<single|multiple>/<user|category|product>
    router.post("/single/:type", controller.uploadFile);
    router.post("/multiple/:type", controller.uploadMultipleFiles);

    return router;
  }
}
