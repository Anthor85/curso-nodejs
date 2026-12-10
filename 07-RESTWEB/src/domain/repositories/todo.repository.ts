import { CreateTodoDto, UpdateTodoDto } from "../dtos";
import { TodoEntity } from "../entities/todo.entity";

export abstract class TodoRepository {
  abstract create(createTodoDto: CreateTodoDto): Promise<TodoEntity>;

  // todo: Paginación
  abstract getAll(): Promise<TodoEntity[]>;

  abstract getById(id: number): Promise<TodoEntity | null>;

  abstract update(updateTodoDto: UpdateTodoDto): Promise<TodoEntity | null>;

  abstract delete(id: number): Promise<TodoEntity | null>;
}
