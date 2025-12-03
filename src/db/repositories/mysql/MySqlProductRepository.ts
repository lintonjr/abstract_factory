import { Product } from "../../../domain/Product";
import { ProductRepository } from "../ProductRepository";

export class MySqlProductRepository implements ProductRepository {
    async findAll(): Promise<Product[]> {
        console.log("[MySQL] Buscando todos os produtos");

        // Simulação de retorno do banco
        return [
            { id: 1, name: "MySQL Product 1", price: 10.5 },
            { id: 2, name: "MySQL Product 2", price: 20.0 }
        ];
    }
}
