import { User } from "../../../domain/User";
import { UserRepository } from "../UserRepository";

export class PostgresUserRepository implements UserRepository {
    async findById(id: number): Promise<User | null> {
        console.log("[Postgres] Buscando usuário por ID:", id);

        // Simulação de retorno do banco
        return {
            id,
            name: "Postgres User " + id,
            email: `user${id}@postgres.local`
        };
    }
}
