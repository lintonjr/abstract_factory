import { RepositoryFactory } from "./RepositoryFactory";
import { UserRepository } from "./repositories/UserRepository";
import { ProductRepository } from "./repositories/ProductRepository";

import { PostgresUserRepository } from "./repositories/postgres/PostgresUserRepository";
import { PostgresProductRepository } from "./repositories/postgres/PostgresProductRepository";

export class PostgresRepositoryFactory implements RepositoryFactory {
    createUserRepository(): UserRepository {
        return new PostgresUserRepository();
    }

    createProductRepository(): ProductRepository {
        return new PostgresProductRepository();
    }
}
