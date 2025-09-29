package todo.entities;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import todo.dtos.TaskDTO;

import java.time.LocalDateTime;

@Entity
public class Task {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(nullable = false)
  private String title;
  @Column(columnDefinition = "TEXT")
  private String description;
  private boolean completed;

  private LocalDateTime creationDate;
  private LocalDateTime lastUpdatedDate;
  private LocalDateTime completedDate;
  @Column(nullable = false, columnDefinition = "integer default 0")
  private int progress;

  @ManyToOne(fetch = FetchType.LAZY)
  private Project project;

  // Constructors
  protected Task() {
    creationDate = LocalDateTime.now();
    lastUpdatedDate = LocalDateTime.now();
  }

  public Task(String title, String description, int progress, Project project) {
    this.title = title;
    this.description = description;
    this.project = project;

    setProgress(progress);
    creationDate = LocalDateTime.now();
    lastUpdatedDate = LocalDateTime.now();
  }

  // Getters and Setters
  public Long getId() {
    return id;
  }

  public void setId(Long id) {
    this.id = id;
  }

  public String getTitle() {
    return title;
  }

  public void setTitle(String title) {
    this.title = title;
  }

  public String getDescription() {
    return description;
  }

  public void setDescription(String description) {
    this.description = description;
    this.lastUpdatedDate = LocalDateTime.now();
  }

  public boolean isCompleted() {
    return completed;
  }

  public void setCompleted(boolean completed) {
    this.completed = completed;
    this.lastUpdatedDate = LocalDateTime.now();

    if (completed) {
      this.completedDate = LocalDateTime.now();
    } else {
      this.completedDate = null;
    }
  }

  public LocalDateTime getCreationDate() {
    return creationDate;
  }

  public void setCreationDate(LocalDateTime creationDate) {
    this.creationDate = creationDate;
  }

  public LocalDateTime getLastUpdatedDate() {
    return lastUpdatedDate;
  }

  public void setLastUpdatedDate(LocalDateTime lastUpdatedDate) {
    this.lastUpdatedDate = lastUpdatedDate;
  }

  public void setCompletedDate(LocalDateTime completedDate) {
    this.completedDate = completedDate;
  }

  public LocalDateTime getCompletedDate() {
    return completedDate;
  }

  public int getProgress() {
    return progress;
  }

  public void setProgress(int progress) {
    this.progress = progress;
    setCompleted(progress == 100);
  }

  public Project getProject() {
    return project;
  }

  public void setProject(Project project) {
    this.project = project;
  }

  @Override
  public final boolean equals(Object o) {
    if (!(o instanceof Task task)) return false;

    return id.equals(task.id) && title.equals(task.title);
  }

  @Override
  public int hashCode() {
    int result = id.hashCode();
    result = 31 * result + title.hashCode();
    return result;
  }

  public TaskDTO toDTO() {
    TaskDTO dto = new TaskDTO();
    dto.setId(this.getId());
    dto.setTitle(this.getTitle());
    dto.setDescription(this.getDescription());
    dto.setCompleted(this.isCompleted());
    dto.setCreationDate(this.getCreationDate());
    dto.setLastUpdatedDate(this.getLastUpdatedDate());
    dto.setCompletedDate(this.getCompletedDate());
    dto.setProgress(this.getProgress());

    if (project != null) {
      dto.setProject(project.getId());
    }
    return dto;
  }
}
