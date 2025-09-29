package todo.dtos;

import java.util.Collection;

public class ProjectDTO {
  private Long id;
  private String name;
  private String description;
  private Collection<TaskDTO> tasks;


  public ProjectDTO() {
    super();
  }

  public Long getId() {
    return id;
  }

  public void setId(Long id) {
    this.id = id;
  }

  public String getName() {
    return name;
  }

  public void setName(String name) {
    this.name = name;
  }

  public String getDescription() {
    return description;
  }

  public void setDescription(String description) {
    this.description = description;
  }

  public Collection<TaskDTO> getTasks() {
    return tasks;
  }

  public void setTasks(Collection<TaskDTO> tasks) {
    this.tasks = tasks;
  }

  @Override
  public final boolean equals(Object o) {
    if (!(o instanceof ProjectDTO that)) return false;

    return id.equals(that.id) && name.equals(that.name);
  }

  @Override
  public int hashCode() {
    int result = id.hashCode();
    result = 31 * result + name.hashCode();
    return result;
  }
}
