package todo.services;

import org.springframework.stereotype.Service;
import todo.dtos.ProjectDTO;
import todo.entities.Project;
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
    return theConvertedDTOs(projectRepository.findAll());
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

    return dto;
  }
}
