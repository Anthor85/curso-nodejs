import { validators } from "../../../config/validators";

export class CreateProductDto {
  private constructor(
    public readonly name: string,
    public readonly available: boolean,
    public readonly price: number,
    public readonly description: string,
    public readonly user: string, //ID
    public readonly category: string, //ID
  ) {}

  static create(props: { [key: string]: any }): [string?, CreateProductDto?] {
    const {
      name,
      available = false,
      price,
      description,
      user,
      category,
    } = props;

    console.log(user);
    console.log(category);

    if (!name) return ["Missing name"];
    if (!user) return ["Missing user"];
    if (!category) return ["Missing category"];
    if (!validators.isMongoID(user)) return ["Invalid Mongo UserID"];
    if (!validators.isMongoID(category)) return ["Invalid Mongo CategoryID"];

    return [
      undefined,
      new CreateProductDto(
        name,
        !!available,
        price,
        description,
        user,
        category,
      ),
    ];
  }
}
