import NoProjectSelected from "../components/NoProjectSelected";
import Sidebar from "../components/Sidebar";
import ProjectDetails from "../components/ProjectDetails";
import { useEffect, useState } from "react";
import SelectedProject from "../components/SelectedProject";

function getFromLocalStorage() {
  const data = localStorage.getItem("projects");
  if (data) {
    return JSON.parse(data);
  }
  return {
    projectState: undefined,
    projects: []
  };
}


export default function Home() {
  const [projectDetails, setProjectDetails] = useState(getFromLocalStorage());
  let content;

  useEffect(() => {
    localStorage.setItem("projects", JSON.stringify(projectDetails));
  }, [projectDetails]);

  function handleProjectSelect() {
    setProjectDetails((prevProjectDetails) => {
      return {
        ...prevProjectDetails,
        projectState: null,
      }
    })
  }

  function handleSave(data) {
    setProjectDetails((prevProjectDetails) => {

      return {
        ...prevProjectDetails,
        projectState: undefined,
        projects: [...prevProjectDetails.projects, data],
      }
    })
  }

  function handleSelectedProject(projectId) {
    const selectedProject = projectDetails.projects.find((project) => project.projectId === projectId)
    setProjectDetails((prevProjectDetails) => {
      return {
        ...prevProjectDetails,
        projectState: selectedProject,
      }
    })

  }

  function handleAddTask(taskinput) {
    setProjectDetails((prevProjectDetails) => {
      const updatedTasks = [...(prevProjectDetails.projectState?.tasks || []), taskinput];
      const updatedProject = {
        ...prevProjectDetails.projectState,
        tasks: updatedTasks,
      };

      const updatedProjects = prevProjectDetails.projects.map((proj) =>
        proj.projectId === updatedProject.projectId ? updatedProject : proj
      );

      return {
        ...prevProjectDetails,
        projectState: updatedProject,
        projects: updatedProjects,
      };
    });
  }
  function handleDeleteTask(taskText) {
    setProjectDetails((prevProjectDetails) => {
      const updatedTasks = prevProjectDetails.projectState.tasks.filter(
        (task) => task !== taskText
      );

      const updatedProject = {
        ...prevProjectDetails.projectState,
        tasks: updatedTasks,
      };

      const updatedProjects = prevProjectDetails.projects.map((proj) =>
        proj.projectId === updatedProject.projectId ? updatedProject : proj
      );

      return {
        ...prevProjectDetails,
        projectState: updatedProject,
        projects: updatedProjects,
      };
    });
  }

  if (projectDetails.projectState === undefined) {
    content = <NoProjectSelected handleProjectSelect={handleProjectSelect} />
  }
  else if (projectDetails.projectState === null) {
    content = <ProjectDetails addOn={handleSave} />
  }
  else if (projectDetails.projectState?.projectId) {
    content = <SelectedProject project={projectDetails?.projectState} handleAddTask={handleAddTask} handleDeleteTask={handleDeleteTask} />
  }


  console.log(projectDetails.projectState);

  return (
    <>
      <Sidebar handleProjectSelect={handleProjectSelect} handleSelectedProject={handleSelectedProject} projects={projectDetails.projects} />
      {content}
    </>
  )
}