package todo.controllers;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import todo.dtos.ProjectDTO;
import todo.services.ProjectService;

import java.util.Collection;

@RestController
@RequestMapping("/api/projects")
public class ProjectController {
  private final ProjectService projectService;

  public ProjectController(ProjectService projectService) {
    this.projectService = projectService;
  }

  @GetMapping("/getAllProjects")
  public Collection<ProjectDTO> getAllProjects() {
    return projectService.findAll();
  }

  // Create task
//  @PostMapping("/saveTask")
//  public TaskDTO saveProject(@RequestBody ProjectDTO project) {
//    return taskService.save(task);
//  }
//
//  // Delete task (keep id in path)
//  @DeleteMapping("/deleteProject/{id}")
//  public void deleteProject(@PathVariable Long id) {
//    taskService.delete(id);
//  }

}
