import {getTasks} from "@/lib/taskDb";
import AddTask from "@/components/AddTask";
import Task from "@/components/TaskComponent";

export default async function Home() {

    const tasks = await getTasks();

    return (<>
        <div className="mb-6">
            {tasks.map((task) => (<Task key={task.id} task={task} />))}
        </div>
        <AddTask />
    </>);
}
