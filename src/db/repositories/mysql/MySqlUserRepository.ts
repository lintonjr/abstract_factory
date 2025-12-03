import { User } from "../../../domain/User";
import { UserRepository } from "../UserRepository";

export class MySqlUserRepository implements UserRepository {
    async findById(id: number): Promise<User | null> {
        console.log("[MySQL] Buscando usuário por ID:", id);

        // Simulação de retorno do banco
        return {
            id,
            name: "MySQL User " + id,
            email: `user${id}@mysql.local`
        };
    }
}
