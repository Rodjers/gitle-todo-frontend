'use client'
import {useState} from "react";
import {createTask} from "@/lib/taskDb";

export default function AddTask() {

    const [ isExpanded, setIsExpanded ] = useState(false);

    const expand = () => {
        setIsExpanded(true);
    }

    const addTask = async (formData: FormData) => {
        setIsExpanded(false);
        await createTask(formData)
    }

    const cancel = async () => {
        setIsExpanded(false);
    }

    return (<>{ !isExpanded ?
        <button className="cursor-pointer" onClick={expand}>+ Add Task</button> :
        <div className="border-2 rounded-lg p-2">
            <form className="w-full" action={addTask}>
                <div className="mb-3">
                    <label className="font-bold" htmlFor="title">Title: </label>
                    <input className="ml-3 border-b-1" type="text" name="title" id="title" />
                </div>
                <div className="mb-3">
                    <label className="font-bold" htmlFor="description">Description: </label>
                    <input className="ml-3 border-b-1" type="text" name="description" id="description" />
                </div>
                <button className="mr-5 bg-gray-600 cursor-pointer p-1" type="submit">Add Task</button>
                <button className="cursor-pointer bg-gray-600 p-1" onClick={cancel}>Cancel</button>
            </form>
        </div>
    }
    </>)
}