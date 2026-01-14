import noProjects from "../assets/no-projects.png"

export default function NoProjectSelected({ handleProjectSelect }) {

    return (
        <div className="flex flex-col items-center justify-center gap-4 w-full p-8 md:p-32">
            <img src={noProjects} alt="no-projects" className="w-1/2 md:w-1/3 lg:w-1/6" />
            <h2>No Project Selected</h2>
            <p className="text-gray-500 text-xs md:text-lg">Select a Project or get start with new one</p>
            <button className="px-4 py-2 rounded transition-colors duration-300" style={{ backgroundColor: '#7C3AED', color: '#FFFFFF' }} onMouseEnter={(e) => e.target.style.backgroundColor = '#F43F5E'} onMouseLeave={(e) => e.target.style.backgroundColor = '#7C3AED'} onClick={handleProjectSelect}>Create New Project</button>
        </div>
    )
}