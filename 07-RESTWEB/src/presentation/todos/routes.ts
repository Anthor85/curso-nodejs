import { Router } from "express";
import { TodosController } from "./controller";
import { TodoDatasourceImpl } from "../../infrastructure/datasource/todo.datasource.impl";
import { TodoRepositoryImpl } from "../../infrastructure/repositories/todo.repository.impl";

export class TodoRoutes {
  static get routes() {
    const router = Router();
    const todosController = new TodosController(
      new TodoRepositoryImpl(new TodoDatasourceImpl()),
    );

    router.get("/", todosController.getTodos);
    router.post("/", todosController.createTodo);
    router.get("/:id", todosController.getTodoById);
    router.put("/:id", todosController.updateTodo);
    router.delete("/:id", todosController.deleteTodo);
    return router;
  }
}
