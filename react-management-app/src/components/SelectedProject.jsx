import {useRef} from "react";
export default function SelectedProject({ project, handleAddTask, handleDeleteTask}) {
    const taskInput = useRef();

    const formattedDate = new Date(project.dueDate).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
   

    return (
        <div className="w-[40rem] mt-20 ml-12">
            <header className="pb-4 mb-4 border-b-2 border-stone-300">
                <div className="flex items-center justify-between">
                    <h1 className="text-3xl font-bold text-stone-600 mb-2">{project.title}</h1>
                    <button className="text-stone-600 hover:text-stone-950">Delete</button>
                </div>
                <p className="mb-4 text-stone-400">{formattedDate}</p>
                <p className="text-stone-600 whitespace-pre-wrap">
                    {project.description}
                </p>
            </header>
            <div>
                <h2 className="text-2xl font-bold text-stone-700 mb-4">Tasks</h2>
                <div className="flex items-center gap-4">
                    <input ref={taskInput} id="title" className="border-b-2 border-gray-300 rounded focus:border-blue-500 focus:outline-none py-2 px-2 w-[20rem] sm:w-[25rem] md:w-[30rem] lg:w-[35rem]" />
                    <button onClick={() => {
        const enteredTask = taskInput.current.value;
    
        if (enteredTask.trim() === '') return;

        handleAddTask(enteredTask);
        taskInput.current.value = ''; 
    }}>Add task</button>
                </div>
                <div>{project.tasks &&
                    <ul className="mt-5 bg-[#ece3c1ff] p-3 rounded-lg ">
                        { project.tasks.map((task,index)=>{
                            return (<div key={index} className="flex items-center justify-between mb-3 mt-5"> 
                            <li>{task}</li> 
                            <button onClick={() => handleDeleteTask(task)}>Delete </button>
                            </div>
                        )
                        })}
                    </ul>
}
                </div>
            </div>
        </div>
    )
}