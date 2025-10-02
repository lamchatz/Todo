package todo.repositories.utility;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.Expression;
import jakarta.persistence.criteria.Predicate;

public class CriteriaUtils {

  private CriteriaUtils() {
    super();
  }

  /**
   * Builds a LIKE pattern based on MatchMode.
   */
  public static String likePattern(String value, MatchMode matchMode) {
    if (value == null) return null;
    switch (matchMode) {
      case START:
        return value + "%";
      case END:
        return "%" + value;
      case ANYWHERE:
      default:
        return "%" + value + "%";
    }
  }

  /**
   * Adds a case-insensitive LIKE predicate to the query.
   */
  public static Predicate buildLikePredicate(
    CriteriaBuilder cb,
    Expression<String> expression,
    String value,
    MatchMode matchMode
  ) {
    if (value == null || value.isEmpty()) return null;
    return cb.like(cb.lower(expression), likePattern(value.toLowerCase(), matchMode));
  }
}
