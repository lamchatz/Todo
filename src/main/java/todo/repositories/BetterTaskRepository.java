package todo.repositories;

import todo.entities.Task;

import java.util.Collection;

public interface BetterTaskRepository {
  Collection<Task> searchBy(Long id, String title, Long projectId);

}
