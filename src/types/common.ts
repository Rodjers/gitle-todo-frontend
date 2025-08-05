export interface NewTask {
    title: string;
    description: string;
}

export interface Task extends NewTask {
    id: string;
    isDone: boolean;
}
