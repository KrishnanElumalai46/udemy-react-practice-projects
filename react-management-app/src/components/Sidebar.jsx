export default function Sidebar({ handleProjectSelect, handleSelectedProject, projects }) {
    return (
        <div className=" w-1/3 mt-20 rounded-r-2xl md:w-80 p-4 md:mt-20 md:rounded-r-2xl" style={{ backgroundColor: '#F97316' }}>
            <div className="">
                <h2 className="text-2xl md:text-3xl ml-4 md:ml-8 font-bold" style={{ color: '#FFFFFF' }}>Your Projects</h2>
                <button className="m-6 md:m-12 p-2 rounded-lg hover:shadow-lg transition-colors duration-300" style={{ backgroundColor: '#7C3AED', color: '#FFFFFF' }} onMouseEnter={(e) => e.target.style.backgroundColor = '#F43F5E'} onMouseLeave={(e) => e.target.style.backgroundColor = '#7C3AED'} onClick={handleProjectSelect}> + Add Project</button>
            </div>
            <ul className="mt-8">
                {projects.map((project) => (
                    <li key={project.projectId} ><button className="w-full text-left px-2 py-1 rounded-sm my-1 transition-colors duration-300 truncate overflow-hidden whitespace-nowrap" style={{ color: '#FFFFFF' }} onMouseEnter={(e) => { e.target.style.backgroundColor = '#F43F5E'; e.target.style.color = '#FFFFFF' }} onMouseLeave={(e) => { e.target.style.backgroundColor = 'transparent'; e.target.style.color = '#FFFFFF' }} onClick={() => handleSelectedProject(project.projectId)}>{project.title}</button></li>
                ))}
            </ul>
        </div>
    )
}
