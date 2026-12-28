import { envs } from "../../config/envs";
import { CategoryModel } from "../mongoDB/models/category.model";
import { ProductModel } from "../mongoDB/models/product.model";
import { UserModel } from "../mongoDB/models/user.model";
import { MongoDatabase } from "../mongoDB/mongo-database";
import { seedData } from "./data";

(async () => {
  await MongoDatabase.connect({
    dbName: envs.MONGO_DB_NAME,
    mongoUrl: envs.MONGO_URL,
  });
  await main();

  await MongoDatabase.disconnect();
})();

const randomBetween0AndX = (x: number) => {
  return Math.floor(Math.random() * x);
};

async function main() {
  //Borrar todo
  await UserModel.syncIndexes(); // borra índices que no estén en el schema

  await Promise.all([
    UserModel.deleteMany(),
    ProductModel.deleteMany(),
    CategoryModel.deleteMany(),
  ]);
  //Crear usuarios
  const users = await UserModel.insertMany(seedData.users);

  //Crear categorias
  const categories = await CategoryModel.insertMany(
    seedData.categories.map((category) => {
      return {
        ...category,
        user: users[0]._id,
      };
    }),
  );

  //Crear productos
  const products = await ProductModel.insertMany(
    seedData.products.map((product) => {
      return {
        ...product,
        user: users[randomBetween0AndX(users.length - 1)]._id,
        category: categories[randomBetween0AndX(categories.length - 1)]._id,
      };
    }),
  );

  console.log("BBDD SEEDED");
}
