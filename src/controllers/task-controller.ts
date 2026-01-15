import { RequestHandler } from "express";
import { registerTask } from "../use-cases/register-task.use-case";
import { createTaskPresenter } from "../presenters/task-presenter";

export const createTask: RequestHandler = async (req, res) => {
    // 1. receber os dados
    const { title } = req.body;

    // 2. mandar os dados para a application (use cases)
    const newTask = await registerTask(title);

    // 3. retornar o resultado (usando os presenters)
    res.status(201).json(createTaskPresenter({
        errorMessage: '',
        data: {
            task: newTask
        }
    }));
}