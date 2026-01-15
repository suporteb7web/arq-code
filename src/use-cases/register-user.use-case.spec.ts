import { createInMemoryUserRepository } from '../tests/ports/in-memory-user-repository';
import { registerUser } from './register-user.use-case';

describe('Register User - Use case', () => {

    it('should register a user succesfully', async () => {
        const userRepository = createInMemoryUserRepository();

        const input = {
            name: 'Bonieky',
            email: 'suporte@b7web.com.br',
            password: '123456'
        }

        await registerUser(input, userRepository);

        const savedUser = await userRepository.findByEmail(input.email);
        expect(savedUser).toBeDefined();
        expect(savedUser?.name).toBe(input.name);
    });

    it('should throw an error if user already exists', async () => {
        const userRepository = createInMemoryUserRepository([
            { id: '123', name: 'Pedro', email: 'pedro@hotmail.com', passwordHash: '123', createdAt: new Date() }
        ]);

        const input = {
            name: 'Bonieky',
            email: 'pedro@hotmail.com',
            password: '123456'
        }

        await expect(registerUser(input, userRepository))
            .rejects
            .toThrow('User email already exists');
    });

});