package todo.controllers;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import todo.dtos.DisplayDTO;
import todo.dtos.TaskDTO;
import todo.services.ProjectService;
import todo.services.TaskService;

import java.util.Collection;

@RestController
@RequestMapping("/api/todos")
public class TaskController {

  private final TaskService taskService;
  private final ProjectService projectService;

  public TaskController(TaskService taskService, ProjectService projectService) {
    this.taskService = taskService;
    this.projectService = projectService;
  }

  @GetMapping("/getAllTasks")
  public Collection<TaskDTO> getAllTasks() {
    return taskService.findAll();
  }

  @PostMapping("/saveTask")
  public TaskDTO saveTask(@RequestBody TaskDTO task) {
    return taskService.save(task);
  }

  @DeleteMapping("/deleteTask/{id}")
  public void deleteTask(@PathVariable Long id) {
    taskService.delete(id);
  }

  @PutMapping("/toggleTask/{id}")
  public void toggleTask(@PathVariable Long id) {
    taskService.toggleTask(id);
  }

  @GetMapping("/loadProjects")
  public Collection<DisplayDTO> loadProjects() {
    return projectService.getDisplayProjects();
  }

  @GetMapping("/searchTasksBy")
  public Collection<TaskDTO> searchTasksBy(
    @RequestParam (value = "id", required = false) Long id,
    @RequestParam (value = "title", required = false) String title,
    @RequestParam  (value = "projectId", required = false) Long projectId) {
     return taskService.searchTasksBy(id, title, projectId);
  }
}
