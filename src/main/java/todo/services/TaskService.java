package todo.services;

import todo.entities.Task;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import todo.repositories.TaskRepository;
import todo.dtos.TaskDTO;

import java.util.ArrayList;
import java.util.Collection;

@Service
public class TaskService {

  private final TaskRepository taskRepository;

  public TaskService(TaskRepository taskRepository) {
    this.taskRepository = taskRepository;
  }

  public Collection<TaskDTO> findAll() {
    return theConvertedDTOs(taskRepository.findAll(Sort.by(Sort.Direction.ASC, "id")));
  }

  private Collection<TaskDTO> theConvertedDTOs(Collection<Task> tasks) {
    Collection<TaskDTO> convertedDTOs = new ArrayList<>(tasks.size());

    for (Task task : tasks) {
      convertedDTOs.add(theConvertedDTO(task));
    }

    return convertedDTOs;
  }

  private TaskDTO theConvertedDTO(Task task) {
    TaskDTO dto = new TaskDTO();
    dto.setId(task.getId());
    dto.setTitle(task.getTitle());
    dto.setDescription(task.getDescription());
    dto.setCompleted(task.isCompleted());
    dto.setCreationDate(task.getCreationDate());
    dto.setLastUpdatedDate(task.getLastUpdatedDate());
    dto.setCompletedDate(task.getCompletedDate());
    dto.setProgress(task.getProgress());
    dto.setProject(task.getProject());
    return dto;
  }

  public TaskDTO save(TaskDTO taskDTO) {
    if (taskDTO.getId() == null) {
      return theConvertedDTO(create(taskDTO));
    }

    return theConvertedDTO(update(taskDTO));
  }

  private Task create(TaskDTO taskDTO) {

    return taskRepository.save(new Task(taskDTO.getTitle(), taskDTO.getDescription(), taskDTO.getProgress(), taskDTO.getProject()));
  }

  private Task update(TaskDTO taskDTO) {
    Task task = taskRepository.getReferenceById(taskDTO.getId());

    task.setDescription(taskDTO.getDescription());
    task.setProgress(taskDTO.getProgress());
    task.setProject(taskDTO.getProject());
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

    return theConvertedDTO(taskRepository.save(task));
  }
}
