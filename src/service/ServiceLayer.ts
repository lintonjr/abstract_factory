import { RepositoryFactory } from "../db/RepositoryFactory";
import { User } from "../domain/User";
import { Product } from "../domain/Product";

export class ServiceLayer {
    private readonly userRepo;
    private readonly productRepo;

    constructor(factory: RepositoryFactory) {
        this.userRepo = factory.createUserRepository();
        this.productRepo = factory.createProductRepository();
    }

    async exampleUseCase(): Promise<void> {
        const userId = 1;

        const user: User | null = await this.userRepo.findById(userId);
        const products: Product[] = await this.productRepo.findAll();

        console.log("=== Example Use Case ===");
        console.log("User:", user);
        console.log("Products:", products);
        console.log("========================");
    }
}
