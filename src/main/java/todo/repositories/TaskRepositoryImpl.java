package todo.repositories;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import todo.entities.Task;
import todo.repositories.utility.CriteriaUtils;
import todo.repositories.utility.MatchMode;

import java.util.ArrayList;
import java.util.Collection;
import java.util.List;

public class TaskRepositoryImpl implements BetterTaskRepository {

  @PersistenceContext
  private EntityManager entityManager;

  @Override
  public Collection<Task> searchBy(Long id, String title, Long projectId) {
    CriteriaBuilder builder = entityManager.getCriteriaBuilder();
    CriteriaQuery<Task> taskQuery = builder.createQuery(Task.class);
    Root<Task> task = taskQuery.from(Task.class);
    List<Predicate> predicates = new ArrayList<>();

    if (id != null) {
      predicates.add(builder.equal(task.get("id"), id));
    }

    if (!isEmpty(title)) {
      predicates.add(CriteriaUtils.buildLikePredicate(builder, task.get("title"), title, MatchMode.ANYWHERE));
    }

    if (projectId != null && projectId != -1) {
      predicates.add(builder.equal(task.get("project").get("id"), projectId));
    }

    taskQuery
      .select(task)
      .where(builder.and(predicates.toArray(new Predicate[0])))
      .orderBy(builder.asc(task.get("id")));

    return entityManager.createQuery(taskQuery).getResultList();
  }

  private boolean isEmpty(String s) {
    return s == null || s.isBlank();
  }

}
