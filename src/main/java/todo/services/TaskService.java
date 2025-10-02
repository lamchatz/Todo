package todo.services;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import todo.dtos.TaskDTO;
import todo.entities.Project;
import todo.entities.Task;
import todo.repositories.ProjectRepository;
import todo.repositories.TaskRepository;

import java.util.ArrayList;
import java.util.Collection;

@Service
public class TaskService {

  private final TaskRepository taskRepository;
  private final ProjectRepository projectRepository;

  public TaskService(TaskRepository taskRepository, ProjectRepository projectRepository) {
    this.taskRepository = taskRepository;
    this.projectRepository = projectRepository;
  }

  public Collection<TaskDTO> findAll() {
    return theConvertedDTOs(taskRepository.findAll(Sort.by(Sort.Direction.ASC, "id")));
  }

  private Collection<TaskDTO> theConvertedDTOs(Collection<Task> tasks) {
    Collection<TaskDTO> convertedDTOs = new ArrayList<>(tasks.size());

    for (Task task : tasks) {
      convertedDTOs.add(task.toDTO());
    }

    return convertedDTOs;
  }

  public TaskDTO save(TaskDTO taskDTO) {
    if (taskDTO.getId() == null) {
      return create(taskDTO).toDTO();
    }

    return update(taskDTO).toDTO();
  }

  private Task create(TaskDTO taskDTO) {

    Project project = null;
    if (taskDTO.getProject() != -1) {
      project = projectRepository.getReferenceById(taskDTO.getProject());
    }
    Task task = new Task(taskDTO.getTitle(), taskDTO.getDescription(), taskDTO.getProgress(), project);
    return taskRepository.save(task);
  }

  private Task update(TaskDTO taskDTO) {
    Task task = taskRepository.getReferenceById(taskDTO.getId());

    task.setDescription(taskDTO.getDescription());
    task.setProgress(taskDTO.getProgress());
    Project project = null;
    if (taskDTO.getProject() != -1) {
      project = projectRepository.getReferenceById(taskDTO.getProject());
    }
    task.setProject(project);
    return taskRepository.save(task);
  }

  public void delete(long id) {
    this.taskRepository.deleteById(id);
  }

  public TaskDTO toggleTask(long id) {
    Task task = taskRepository.getReferenceById(id);
    if (task.isCompleted()) {
      task.setProgress(0);
    } else {
      task.setProgress(100);
    }

    return taskRepository.save(task).toDTO();
  }

  public Collection<TaskDTO> searchTasksBy(Long id, String title, Long projectId) {
    return theConvertedDTOs(taskRepository.searchBy(id, title, projectId));
  }
}
