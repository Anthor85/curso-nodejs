export class TodoEntity {
  constructor(
    public readonly id: number,
    public readonly title: string,
    public readonly completed: boolean,
    public readonly createdAt: Date,
  ) {}

  get isCompleted() {
    return this.completed;
  }

  public static fromPrisma = (prismaTodo: { [key: string]: any }): TodoEntity => {
    const { id, title, completed, createdAt } = prismaTodo;
    if (!id || !title || completed === undefined || !createdAt) {
      throw new Error("Invalid Prisma Todo object");
    }
    return new TodoEntity(id, title, completed, createdAt);
  };
}
