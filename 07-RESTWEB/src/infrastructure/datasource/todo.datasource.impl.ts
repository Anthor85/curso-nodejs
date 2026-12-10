import { CustomError, TodoDatasource, TodoEntity, UpdateTodoDto } from "../../domain";
import { CreateTodoDto } from "../../domain/dtos/todos/create-todo.dto";
import { prismaDB } from "../../data/postgreSQL";

export class TodoDatasourceImpl implements TodoDatasource {
  async getById(id: number): Promise<TodoEntity> {
    const todo = await prismaDB.todo.whereUnique({ id }).first();
    if (!todo) {
      throw new CustomError(`Todo with id ${id} not found`, 404);
    }
    return TodoEntity.fromPrisma(todo);
  }

  async update(updateTodoDto: UpdateTodoDto): Promise<TodoEntity> {
    await this.getById(updateTodoDto.id);
    const updatedTodo = await prismaDB.todo
      .whereUnique({ id: updateTodoDto.id })
      .update(updateTodoDto.values);
    return TodoEntity.fromPrisma(updatedTodo!);
  }

  async delete(id: number): Promise<TodoEntity> {
    await this.getById(id);
    const deletedTodo = await prismaDB.todo.whereUnique({ id }).delete();
    return TodoEntity.fromPrisma(deletedTodo!);
  }

  async create(createTodoDto: CreateTodoDto): Promise<TodoEntity> {
    const todo = await prismaDB.todo.create({ title: createTodoDto.title });
    return TodoEntity.fromPrisma(todo);
  }

  async getAll(): Promise<TodoEntity[]> {
    const todos = await prismaDB.todo.all();
    return todos.map(TodoEntity.fromPrisma);
  }
}
