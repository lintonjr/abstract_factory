import { RepositoryFactory } from "./RepositoryFactory";
import { UserRepository } from "./repositories/UserRepository";
import { ProductRepository } from "./repositories/ProductRepository";

import { MySqlUserRepository } from "./repositories/mysql/MySqlUserRepository";
import { MySqlProductRepository } from "./repositories/mysql/MySqlProductRepository";

export class MySqlRepositoryFactory implements RepositoryFactory {
    createUserRepository(): UserRepository {
        return new MySqlUserRepository();
    }

    createProductRepository(): ProductRepository {
        return new MySqlProductRepository();
    }
}
