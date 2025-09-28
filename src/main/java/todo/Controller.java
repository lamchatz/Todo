package todo;

import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController
@RequestMapping("/api/todos")
public class Controller {

  private final TaskRepository taskRepository;

  public Controller(TaskRepository taskRepository) {
    this.taskRepository = taskRepository;
  }

  // GET all tasks
  @GetMapping("/getAllTasks")
  public List<Task> getAllTasks() {
    return taskRepository.findAll();
  }

  // Create task
  @PostMapping("/createTask")
  public Task createTask(@RequestBody Task task) {
    task.setCompleted(false);
    return taskRepository.save(task);
  }

  // Update task: no id in URL, read from body
  @PutMapping("/updateTask")
  public Task updateTask(@RequestBody Task updatedTask) {
    Task task = taskRepository.findById(updatedTask.getId())
      .orElseThrow(() -> new RuntimeException("Task not found with id " + updatedTask.getId()));

    task.setTitle(updatedTask.getTitle());
    task.setDescription(updatedTask.getDescription());
    task.setCompleted(updatedTask.isCompleted());
    return taskRepository.save(task);
  }

  // Delete task (keep id in path)
  @DeleteMapping("/deleteTask/{id}")
  public void deleteTask(@PathVariable Long id) {
    taskRepository.deleteById(id);
  }
}
