'use server'
import {NewTask, Task} from "@/types/common";
import fs from "node:fs/promises";
import {v4 as uuid } from "uuid";
import {revalidatePath} from "next/cache";

export const getTasks = async (): Promise<Task[]> => {

    const tasksString = await fs.readFile('./db/tasks.json', 'utf8');

    return JSON.parse(tasksString);
}

export const saveTasks = async (tasks: Task[]): Promise<void> => {
    await fs.writeFile('./db/tasks.json', JSON.stringify(tasks, null,2), 'utf8');
}

export const addTask = async (newTask: NewTask): Promise<void> => {

    const task = {
        ...newTask,
        id: uuid(),
        isDone: false,
    };

    const tasks = await getTasks();

    tasks.push(task);

    return saveTasks(tasks);
}

export const deleteTask = async (id: string): Promise<void> => {

    const tasks = await getTasks();

    const newTasks = tasks.filter((task) => task.id !== id);

    await saveTasks(newTasks);

    revalidatePath("/")
}

export const createTask = async (formData: FormData)=> {

    const newTask = {
        title: formData.get('title')?.toString() || '',
        description: formData.get('description')?.toString() || '',
    }

    await addTask(newTask);

    revalidatePath("/")
}
