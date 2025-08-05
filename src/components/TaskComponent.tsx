'use client'
import {Task} from "@/types/common";
import {deleteTask} from "@/lib/taskDb";

interface Props {
    task: Task;
}

export default function TaskComponent(props: Props) {

    return (<div className="mb-2 border-2 rounded-lg p-2" key={props.task.id}>
        <div className="flex flex-row justify-between">
            <div className="font-bold">{props.task.title}</div>
            <div className="cursor-pointer" onClick={() => deleteTask(props.task.id)}>X</div>
        </div>
        <div>{props.task.description}</div>
    </div>)
}