import { prismaDB } from "../../data/postgreSQL";
import { TodoRepository } from "../../domain";
import { UpdateTodoDto } from "../../domain/dtos";
import { CreateTodoDto } from "../../domain/dtos/todos/create-todo.dto";

// const todos = [
//   {
//     id: 1,
//     title: "Learn TypeScript",
//     completed: false,
//     createdAt: new Date(),
//   },
//   {
//     id: 2,
//     title: "Build a REST API",
//     completed: false,
//     createdAt: new Date(),
//   },
//   {
//     id: 3,
//     title: "Deploy the application",
//     completed: false,
//     createdAt: new Date(),
//   },
// ];

export class TodosController {
  // Inyección de dependencias
  constructor(private readonly todoRepository: TodoRepository) {}

  public getTodos = async (req: any, res: any) => {
    const todos = await this.todoRepository.getAll();
    return res.json(todos);
    // const todos = await prismaDB.todo.all();
    // res.json(todos);
  };

  private selectTodoById = async (id: number) => {
    const todo = await this.todoRepository.getById(id);
    return todo;
    // const todo = await prismaDB.todo.whereUnique({ id }).first();
    // return todo;
  };

  public getTodoById = async (req: any, res: any) => {
    const { id } = req.params;
    if (isNaN(parseInt(id))) {
      return res.status(400).json({ message: "Invalid ID" });
    }
    // const todo = todos.find((t) => t.id === parseInt(id));
    // const todo = await this.selectTodoById(parseInt(id));
    const todo = await this.todoRepository.getById(parseInt(id));
    return todo
      ? res.json(todo)
      : res.status(404).json({ message: "Todo not found" });
  };

  public createTodo = async (req: any, res: any) => {
    //Se puede usar express-validator para validar los datos de entrada, pero en este caso se hace manualmente
    const [error, createTodoDto] = CreateTodoDto.create(req.body);
    if (error) {
      return res.status(400).json({ message: error });
    }
    if (!createTodoDto) {
      return res.status(400).json({ message: "Invalid todo data" });
    }

    const newTodo = await this.todoRepository.create(createTodoDto);
    // const newTodo = await prismaDB.todo.create({
    //   title: createTodoDto.title,
    // });
    res.json(newTodo);

    // const newTodo = {
    //   id: todos.length + 1,
    //   title,
    //   completed: false,
    //   createdAt: new Date(),
    // };
    // todos.push(newTodo);
    // return res.status(201).json(newTodo);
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
    // const todoIndex = todos.findIndex((t) => t.id === id);
    const todo = await this.selectTodoById(id);
    if (!todo /*|| todoIndex === -1*/) {
      return res.status(404).json({ message: "Todo not found" });
    }
    const updatedTodo = await this.todoRepository.update(updateTodoDto);
    // const updatedTodo = await prismaDB.todo.whereUnique({ id }).update({
    //   title: updateTodoDto!.values.title,
    //   completed: updateTodoDto!.values.completed,
    // });
    return res.json(updatedTodo);
    // if (title !== undefined) {
    //   todos[todoIndex!]!.title = title;
    // }
    // if (completed !== undefined) {
    //   todos[todoIndex]!.completed = completed;
    // }
    // return res.json(todos[todoIndex]);
  };

  public deleteTodo = async (req: any, res: any) => {
    const id = +req.params.id;
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid ID" });
    }
    const todo = await this.todoRepository.delete(id);
    // const todo = await prismaDB.todo.whereUnique({ id }).delete();
    // const todoIndex = todos.findIndex((t) => t.id === id);
    if (!todo /*|| todoIndex === -1*/) {
      return res.status(404).json({ message: "Todo not found" });
    }
    // todos.splice(todoIndex, 1);
    return res.status(204).send();
  };
}
