import { UserRepository } from "./repositories/UserRepository";
import { ProductRepository } from "./repositories/ProductRepository";

export interface RepositoryFactory {
    createUserRepository(): UserRepository;
    createProductRepository(): ProductRepository;
}
