package com.mathgame.repository;

import com.mathgame.entity.Question;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface QuestionRepository extends JpaRepository<Question, Long> {
    List<Question> findByGradeLevelAndType(Integer gradeLevel, Question.QuestionType type);
    List<Question> findByGradeLevelOrderByDifficultyAsc(Integer gradeLevel);
    
    @Query("SELECT q FROM Question q WHERE q.gradeLevel = :gradeLevel ORDER BY RAND() LIMIT 1")
    Optional<Question> findRandomByGradeLevel(Integer gradeLevel);
    
    @Query("SELECT q FROM Question q WHERE q.gradeLevel = :gradeLevel AND q.type = :type ORDER BY RAND() LIMIT :limit")
    List<Question> findRandomByGradeLevelAndType(Integer gradeLevel, Question.QuestionType type, int limit);
}
