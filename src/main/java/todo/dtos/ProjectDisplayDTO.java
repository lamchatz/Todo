package todo.dtos;

public class ProjectDisplayDTO {
  private long id;
  private String name;

  public ProjectDisplayDTO() {
    super();
  }

  public ProjectDisplayDTO(long id, String name) {
    this.id = id;
    this.name = name;
  }

  public long getId() {
    return id;
  }

  public void setId(long id) {
    this.id = id;
  }

  public String getName() {
    return name;
  }

  public void setName(String name) {
    this.name = name;
  }

  @Override
  public final boolean equals(Object o) {
    if (!(o instanceof ProjectDisplayDTO that)) return false;

    return id == that.id && name.equals(that.name);
  }

  @Override
  public int hashCode() {
    int result = Long.hashCode(id);
    result = 31 * result + name.hashCode();
    return result;
  }
}
