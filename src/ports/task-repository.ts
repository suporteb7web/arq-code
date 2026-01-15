import { Task } from "../entities/task"

export type ITaskRepository = {
    save: (task: Task) => Promise<void>;
}

export const TaskRepositoryPostgreSQL: ITaskRepository = {
    save: async (task: Task) => {
        // processo de salvar no banco de dados
    }
}

export const TaskRepositoryMongoDB: ITaskRepository = {
    save: async (task: Task) => {
        // processo de salvar no banco de dados
    }
}