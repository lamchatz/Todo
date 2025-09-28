package todo;

import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/todos") // base path for all endpoints
public class Controller {

  private final TaskRepository taskRepository;

  public Controller(TaskRepository taskRepository) {
    this.taskRepository = taskRepository;
  }

  // Get all tasks
  @GetMapping
  public List<Task> getAllTasks() {
    return taskRepository.findAll();
  }

  // Get a single task by ID
  @GetMapping("/{id}")
  public Task getTaskById(@PathVariable Long id) {
    return taskRepository.findById(id)
      .orElseThrow(() -> new RuntimeException("Task not found with id " + id));
  }

  // Create a new task
  @PostMapping
  public Task createTask(@RequestBody Task task) {
    task.setCompleted(false); // default new tasks to incomplete
    return taskRepository.save(task);
  }

  // Update a task
  @PutMapping("/{id}")
  public Task updateTask(@PathVariable Long id, @RequestBody Task updatedTask) {
    Task task = taskRepository.findById(id)
      .orElseThrow(() -> new RuntimeException("Task not found with id " + id));

    task.setTitle(updatedTask.getTitle());
    task.setCompleted(updatedTask.isCompleted());
    return taskRepository.save(task);
  }

  // Delete a task
  @DeleteMapping("/{id}")
  public void deleteTask(@PathVariable Long id) {
    taskRepository.deleteById(id);
  }
}
