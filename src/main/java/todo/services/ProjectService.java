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
import java.util.Comparator;
import java.util.List;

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
    setTasksInfo(dto, project.getTasks());

    return dto;
  }

  private void setTasksInfo(ProjectDTO projectDTO, Collection<Task> tasks) {
    int total = tasks.size();
    int completedCount = 0;

    // Sort tasks: incomplete first, then completed by completedDate ascending
    List<Task> sortedTasks = tasks.stream()
      .sorted(Comparator
        .comparing(Task::isCompleted) // incomplete (false) first
        .thenComparing(Task::getCompletedDate, Comparator.nullsLast(Comparator.naturalOrder())) // completedDate asc
        .thenComparing(Task::getId)) // tie-breaker: id asc
      .toList();

    Collection<TaskDTO> taskDTOs = new ArrayList<>(total);
    for (Task task : sortedTasks) {
      taskDTOs.add(task.toDTO());
      if (task.isCompleted()) {
        completedCount++;
      }
    }

    projectDTO.setTasks(taskDTOs);
    projectDTO.setCompleted(completedCount);
    projectDTO.setIncompleted(total - completedCount);
    projectDTO.setTotal(total);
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
