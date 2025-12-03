import { Product } from "../../../domain/Product";
import { ProductRepository } from "../ProductRepository";

export class PostgresProductRepository implements ProductRepository {
    async findAll(): Promise<Product[]> {
        console.log("[Postgres] Buscando todos os produtos");

        // Simulação de retorno do banco
        return [
            { id: 1, name: "Postgres Product 1", price: 11.0 },
            { id: 2, name: "Postgres Product 2", price: 25.0 }
        ];
    }
}
