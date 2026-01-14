import Input from './Input';
import { useRef } from 'react';
import { toast } from 'react-toastify';

export default function ProjectDetails({ addOn }) {
    const title = useRef();
    const description = useRef();
    const dueDate = useRef();

    function handleSubmit(event) {
        event.preventDefault();
        if (title.current.value === "" || description.current.value === "" || dueDate.current.value === "") {
            toast.error("All fields are required");
            return;
        }
        else {
            addOn({
                projectId: Math.random(),
                title: title.current.value,
                description: description.current.value,
                dueDate: dueDate.current.value
            })
            toast.success("Project added successfully");
        }
    }

    return (
        <div className="flex flex-col items-center justify-center gap-4 w-1/2 p-0 md:p-37 ml-20 ">
            <form className="w-full p-6 rounded" style={{ backgroundColor: '#FFFBEB' }}>
                <div className="flex flex-col md:flex-row justify-end gap-4 w-full">
                    <button className="px-4 py-2 rounded transition-colors duration-300" style={{ backgroundColor: '#F43F5E', color: '#FFFFFF' }} onMouseEnter={(e) => e.target.style.opacity = '0.8'} onMouseLeave={(e) => e.target.style.opacity = '1'}>Cancel</button>
                    <button className="px-4 py-2 rounded transition-colors duration-300" style={{ backgroundColor: '#7C3AED', color: '#FFFFFF' }} onMouseEnter={(e) => e.target.style.opacity = '0.8'} onMouseLeave={(e) => e.target.style.opacity = '1'} onClick={handleSubmit}>Save</button>
                </div>
                <Input type="text" label="Title" ref={title} />
                <Input label="Description" isTextArea ref={description} />
                <Input type="date" label="Due Date" ref={dueDate} />
            </form>
        </div>
    )
}
