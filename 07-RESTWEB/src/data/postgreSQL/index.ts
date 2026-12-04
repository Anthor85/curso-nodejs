import { db, contract } from "../../prisma/db";

const prismaDB = db.orm.public;

export { prismaDB, contract };