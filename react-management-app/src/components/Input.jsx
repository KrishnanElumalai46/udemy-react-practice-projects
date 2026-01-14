export default function Input({ label, isTextArea , ref,...props }) {

    return (
        <div className="flex flex-col gap-2">
            <label className="text-lg font-semibold" >{label}</label>
            {isTextArea ?
                <textarea ref={ref} id="title" className="border-b-2 border-gray-300 rounded focus:border-blue-500 focus:outline-none py-2 px-2" {...props}/> :
                <input ref={ref}  id="title" className="border-b-2 border-gray-300 rounded focus:border-blue-500 focus:outline-none py-2 px-2" {...props}/>
            }
        </div>
    )
}