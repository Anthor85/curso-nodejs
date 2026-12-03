import { Router } from "express";
import { TodosController } from "./controller";

export class TodoRoutes {
  static get routes() {
    const router = Router();
    const todosController = new TodosController();

    router.get("/", todosController.getTodos);
    router.post("/", todosController.createTodo);
    router.get("/:id", todosController.getTodoById);
    router.put("/:id", todosController.updateTodo);
    router.delete("/:id", todosController.deleteTodo);
    return router;
  }
}
