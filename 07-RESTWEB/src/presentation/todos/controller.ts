import {
  CreateTodo,
  DeleteTodo,
  GetTodo,
  GetTodos,
  TodoRepository,
  UpdateTodo,
} from "../../domain";
import { UpdateTodoDto } from "../../domain/dtos";
import { CreateTodoDto } from "../../domain/dtos/todos/create-todo.dto";

export class TodosController {
  constructor(private readonly todoRepository: TodoRepository) {}

  private resError = (error: String, res: any) => {
    res.status(400).json({ error });
  };

  public getTodos = (req: any, res: any) => {
    new GetTodos(this.todoRepository)
      .execute()
      .then((todos) => res.json(todos))
      .catch((error) => this.resError(error, res));
  };

  private selectTodoById = async (id: number) => {
    const todo = await this.todoRepository.getById(id);
    return todo;
  };

  public getTodoById = async (req: any, res: any) => {
    const { id } = req.params;
    if (isNaN(parseInt(id))) {
      return res.status(400).json({ message: "Invalid ID" });
    }

    new GetTodo(this.todoRepository)
      .execute(id)
      .then((todos) => res.json(todos))
      .catch((error) => this.resError(error, res));
  };

  public createTodo = async (req: any, res: any) => {
    const [error, createTodoDto] = CreateTodoDto.create(req.body);
    if (error) {
      return res.status(400).json({ message: error });
    }
    if (!createTodoDto) {
      return res.status(400).json({ message: "Invalid todo data" });
    }

    new CreateTodo(this.todoRepository)
      .execute(createTodoDto)
      .then((todos) => res.json(todos))
      .catch((error) => this.resError(error, res));
  };

  public updateTodo = async (req: any, res: any) => {
    const id = +req.params.id;
    const [error, updateTodoDto] = UpdateTodoDto.update({ ...req.body, id });
    if (error) {
      return res.status(400).json({ message: error });
    }
    if (!updateTodoDto) {
      return res.status(400).json({ message: "Invalid todo data" });
    }
    const todo = await this.selectTodoById(id);
    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }
    new UpdateTodo(this.todoRepository)
      .execute(updateTodoDto)
      .then((todos) => res.json(todos))
      .catch((error) => this.resError(error, res));
  };

  public deleteTodo = async (req: any, res: any) => {
    const id = +req.params.id;
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid ID" });
    }
    new DeleteTodo(this.todoRepository)
      .execute(id)
      .then((todos) => res.json(todos))
      .catch((error) => this.resError(error, res));
  };
}
