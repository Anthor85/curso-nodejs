import { CategoryModel, ProductModel, UserModel } from "../../data";
import {
  CreateProductDto,
  CustomError,
  PaginationDto,
  UserEntity,
} from "../../domain";

export class ProductService {
  constructor() {}

  async createProduct(createProductDto: CreateProductDto) {
    const productExists = await ProductModel.findOne({
      name: createProductDto.name,
    });
    if (productExists) throw CustomError.badRequest("Product already exists");

    const userExists = UserModel.findById(createProductDto.user);
    if (!userExists) return ["User doesn't exists"];

    const categoryExists = CategoryModel.findById(createProductDto.category);
    if (!categoryExists) return ["Category doesn't exists"];

    try {
      const product = new ProductModel({
        ...createProductDto,
      });

      await product.save();

      return {
        id: product.id,
        name: product.name,
        available: product.available,
        price: product.price,
        description: product.description,
        user: product.user,
        category: product.category,
      };
    } catch (error) {
      throw CustomError.internalServer(`${error}`);
    }
  }

  async getCategories(paginationDto: PaginationDto) {
    const { page, limit } = paginationDto;
    try {
      const [products, total] = await Promise.all([
        await ProductModel.find()
          .skip((page - 1) * limit)
          .limit(limit)
          .populate("category")
          .populate("user"),
        await ProductModel.countDocuments(),
      ]);
      return {
        total,
        page,
        limit,
        next: `/api/products?page=${page + 1}&limit=${limit}`,
        prev:
          page - 1 > 0 ? `/api/products?page=${page - 1}&limit=${limit}` : null,
        products,
      };
    } catch (error) {
      throw CustomError.internalServer("Internal Server error");
    }
  }
}
