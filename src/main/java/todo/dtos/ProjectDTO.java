package todo.dtos;

import java.util.Collection;

public class ProjectDTO {
  private Long id;
  private String name;
  private String description;
  private Collection<TaskDTO> tasks;
  private int completed;
  private int incompleted;
  private int total;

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

  public int getCompleted() {
    return completed;
  }

  public void setCompleted(int completed) {
    this.completed = completed;
  }

  public int getIncompleted() {
    return incompleted;
  }

  public void setIncompleted(int incompleted) {
    this.incompleted = incompleted;
  }

  public int getTotal() {
    return total;
  }

  public void setTotal(int total) {
    this.total = total;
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
