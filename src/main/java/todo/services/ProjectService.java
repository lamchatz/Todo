package todo.services;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import todo.dtos.ProjectDTO;
import todo.dtos.DisplayDTO;
import todo.dtos.TaskDTO;
import todo.entities.Project;
import todo.entities.Task;
import todo.repositories.ProjectRepository;

import java.util.ArrayList;
import java.util.Collection;

@Service
public class ProjectService {

  private final ProjectRepository projectRepository;

  public ProjectService(ProjectRepository projectRepository) {
    this.projectRepository = projectRepository;
  }

  public Collection<ProjectDTO> findAll() {
    return theConvertedDTOs(projectRepository.findAll(Sort.by(Sort.Direction.ASC, "name")));
  }

  private Collection<ProjectDTO> theConvertedDTOs(Collection<Project> projects) {
    Collection<ProjectDTO> dtos = new ArrayList<>(projects.size());
    for (Project project : projects) {
      dtos.add(theConvertedDTO(project));
    }

    return dtos;
  }

  private ProjectDTO theConvertedDTO(Project project) {
    ProjectDTO dto = new ProjectDTO();

    dto.setId(project.getId());
    dto.setName(project.getName());
    dto.setDescription(project.getDescription());
    dto.setTasks(theConvertedTabs(project.getTasks()));

   return dto;
  }

  private Collection<TaskDTO> theConvertedTabs(Collection<Task> tasks) {
    Collection<TaskDTO> taskDTOs = new ArrayList<>(tasks.size());

    for (Task task : tasks) {
      taskDTOs.add(task.toDTO());
    }

    return taskDTOs;
  }


  public ProjectDTO save(ProjectDTO taskDTO) {
    if (taskDTO.getId() == null) {
      return theConvertedDTO(create(taskDTO));
    }

    return theConvertedDTO(update(taskDTO));
  }

  private Project create(ProjectDTO taskDTO) {

    return projectRepository.save(new Project(taskDTO.getName(), taskDTO.getDescription()));
  }

  private Project update(ProjectDTO taskDTO) {
    Project task = projectRepository.getReferenceById(taskDTO.getId());

    task.setDescription(taskDTO.getDescription());
    return projectRepository.save(task);
  }

  public void delete(long id) {
    this.projectRepository.deleteById(id);
  }

  public Collection<DisplayDTO> getDisplayProjects() {
    Collection<Project> projects = projectRepository.findAll(Sort.by(Sort.Direction.ASC, "name"));
    Collection<DisplayDTO> dtos = new ArrayList<>(projects.size());

    for (Project project : projects) {
      dtos.add(new DisplayDTO(project.getId(), project.getName()));
    }

    return dtos;
  }
}
