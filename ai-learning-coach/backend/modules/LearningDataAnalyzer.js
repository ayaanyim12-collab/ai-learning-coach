/**
 * Learning Data Analyzer Module
 * Analyzes student problem-solving data to identify patterns and weaknesses
 * 
 * Input: Array of problem attempts with metadata
 * Output: Comprehensive JSON analysis of learning performance
 */

class LearningDataAnalyzer {
  /**
   * Analyze a single problem attempt
   * @param {Object} problemData - { problem_id, correct_or_wrong, solving_time, concept_tag }
   * @returns {Object} Analyzed problem data with mistake classification
   */
  static analyzeProblem(problemData) {
    const { problem_id, correct_or_wrong, solving_time, concept_tag } = problemData;

    if (!problem_id || correct_or_wrong === undefined || !concept_tag) {
      throw new Error('Missing required fields: problem_id, correct_or_wrong, concept_tag');
    }

    const isCorrect = Boolean(correct_or_wrong);
    let mistakeType = null;

    if (!isCorrect) {
      mistakeType = this.classifyMistake(problemData);
    }

    return {
      problem_id,
      correct: isCorrect,
      solving_time: solving_time || 0,
      concept_tag,
      mistake_type: mistakeType,
      timestamp: new Date().toISOString(),
    };
  }

  /**
   * Classify the type of mistake made
   * @param {Object} problemData - Problem attempt data
   * @returns {string} Mistake type classification
   */
  static classifyMistake(problemData) {
    const { solving_time = 0, concept_tag, problem_id } = problemData;

    // Rule 1: Very quick solution for complex topic = likely concept misunderstanding
    const complexTopics = ['algebra', 'calculus', 'physics', 'thermodynamics', 'quantum'];
    const isComplexTopic = complexTopics.some(topic =>
      concept_tag.toLowerCase().includes(topic)
    );

    if (isComplexTopic && solving_time < 30) {
      return 'concept_misunderstanding';
    }

    // Rule 2: Very long time spent = likely calculation mistake or struggling
    if (solving_time > 300) {
      return 'calculation_mistake';
    }

    // Rule 3: Medium time = likely question misinterpretation
    if (solving_time >= 30 && solving_time <= 120) {
      return 'question_misinterpretation';
    }

    // Default classification based on time threshold
    return solving_time < 60 ? 'question_misinterpretation' : 'calculation_mistake';
  }

  /**
   * Analyze multiple problem attempts
   * @param {Array} problemsData - Array of problem attempts
   * @returns {Object} Comprehensive analysis JSON
   */
  static analyzeStudentPerformance(problemsData) {
    if (!Array.isArray(problemsData) || problemsData.length === 0) {
      throw new Error('problemsData must be a non-empty array');
    }

    // Analyze individual problems
    const analyzedProblems = problemsData.map(problem =>
      this.analyzeProblem(problem)
    );

    // Calculate accuracy metrics
    const accuracy = this.calculateAccuracy(analyzedProblems);

    // Detect weak concepts
    const weakConcepts = this.detectWeakConcepts(analyzedProblems);

    // Analyze mistake patterns
    const mistakePatterns = this.analyzeMistakePatterns(analyzedProblems);

    // Calculate time analysis
    const timeAnalysis = this.analyzeTimePatterns(analyzedProblems);

    return {
      summary: {
        total_problems: analyzedProblems.length,
        correct_count: analyzedProblems.filter(p => p.correct).length,
        incorrect_count: analyzedProblems.filter(p => !p.correct).length,
        overall_accuracy: accuracy.overall,
      },
      accuracy_metrics: accuracy,
      weak_concepts: weakConcepts,
      mistake_patterns: mistakePatterns,
      time_analysis: timeAnalysis,
      problems_analyzed: analyzedProblems,
    };
  }

  /**
   * Calculate accuracy metrics
   * @param {Array} analyzedProblems - Analyzed problem data
   * @returns {Object} Accuracy statistics
   */
  static calculateAccuracy(analyzedProblems) {
    const total = analyzedProblems.length;
    const correct = analyzedProblems.filter(p => p.correct).length;
    const incorrect = total - correct;

    // Accuracy by concept
    const accuracyByConceptMap = {};
    analyzedProblems.forEach(p => {
      const concept = p.concept_tag;
      if (!accuracyByConceptMap[concept]) {
        accuracyByConceptMap[concept] = { correct: 0, total: 0 };
      }
      accuracyByConceptMap[concept].total++;
      if (p.correct) {
        accuracyByConceptMap[concept].correct++;
      }
    });

    const accuracyByConcept = Object.entries(accuracyByConceptMap).map(
      ([concept, data]) => ({
        concept,
        accuracy: Math.round((data.correct / data.total) * 100),
        correct_count: data.correct,
        total_count: data.total,
      })
    );

    return {
      overall: Math.round((correct / total) * 100),
      correct_count: correct,
      incorrect_count: incorrect,
      total_count: total,
      by_concept: accuracyByConcept,
    };
  }

  /**
   * Detect weak concepts based on accuracy and patterns
   * @param {Array} analyzedProblems - Analyzed problem data
   * @returns {Array} Weak concepts ranked by severity
   */
  static detectWeakConcepts(analyzedProblems) {
    const conceptStats = {};

    // Gather statistics per concept
    analyzedProblems.forEach(p => {
      const concept = p.concept_tag;
      if (!conceptStats[concept]) {
        conceptStats[concept] = {
          total: 0,
          correct: 0,
          incorrect: 0,
          mistakes: {
            concept_misunderstanding: 0,
            calculation_mistake: 0,
            question_misinterpretation: 0,
          },
          solving_times: [],
        };
      }

      conceptStats[concept].total++;
      conceptStats[concept].solving_times.push(p.solving_time);

      if (p.correct) {
        conceptStats[concept].correct++;
      } else {
        conceptStats[concept].incorrect++;
        if (p.mistake_type) {
          conceptStats[concept].mistakes[p.mistake_type]++;
        }
      }
    });

    // Calculate weakness scores
    const weakConcepts = Object.entries(conceptStats)
      .map(([concept, stats]) => {
        const accuracy = (stats.correct / stats.total) * 100;
        const primaryMistake = Object.entries(stats.mistakes)
          .sort(([, a], [, b]) => b - a)[0];

        // Weakness score: lower accuracy = higher weakness
        const weaknessScore = 100 - accuracy;

        const avgTime = stats.solving_times.reduce((a, b) => a + b, 0) / stats.solving_times.length;

        return {
          concept,
          weakness_score: Math.round(weaknessScore),
          accuracy: Math.round(accuracy),
          total_attempts: stats.total,
          correct_attempts: stats.correct,
          incorrect_attempts: stats.incorrect,
          primary_mistake_type: primaryMistake ? primaryMistake[0] : null,
          mistake_frequency: primaryMistake ? primaryMistake[1] : 0,
          average_solving_time: Math.round(avgTime),
          severity: this.calculateSeverity(accuracy, stats.total),
        };
      })
      .filter(concept => concept.accuracy < 100) // Only weak concepts
      .sort((a, b) => b.weakness_score - a.weakness_score);

    return weakConcepts;
  }

  /**
   * Determine severity level based on accuracy and attempt count
   * @param {number} accuracy - Accuracy percentage
   * @param {number} totalAttempts - Total attempts at concept
   * @returns {string} Severity level
   */
  static calculateSeverity(accuracy, totalAttempts) {
    if (accuracy >= 80) return 'low';
    if (accuracy >= 60) return 'medium';
    if (accuracy >= 40) return 'high';
    return 'critical';
  }

  /**
   * Analyze mistake patterns and distributions
   * @param {Array} analyzedProblems - Analyzed problem data
   * @returns {Object} Mistake pattern analysis
   */
  static analyzeMistakePatterns(analyzedProblems) {
    const mistakes = {
      concept_misunderstanding: [],
      calculation_mistake: [],
      question_misinterpretation: [],
    };

    const mistakeCounts = {
      concept_misunderstanding: 0,
      calculation_mistake: 0,
      question_misinterpretation: 0,
    };

    analyzedProblems.forEach(p => {
      if (!p.correct && p.mistake_type) {
        mistakeCounts[p.mistake_type]++;
        mistakes[p.mistake_type].push({
          problem_id: p.problem_id,
          concept: p.concept_tag,
          solving_time: p.solving_time,
        });
      }
    });

    const totalMistakes = Object.values(mistakeCounts).reduce((a, b) => a + b, 0);
    const total = analyzedProblems.length;

    return {
      total_mistakes: totalMistakes,
      total_problems: total,
      mistake_percentage: totalMistakes > 0 ? Math.round((totalMistakes / total) * 100) : 0,
      by_type: {
        concept_misunderstanding: {
          count: mistakeCounts.concept_misunderstanding,
          percentage: totalMistakes > 0
            ? Math.round((mistakeCounts.concept_misunderstanding / totalMistakes) * 100)
            : 0,
          problems: mistakes.concept_misunderstanding,
          description: 'Student lacks fundamental understanding of the concept',
        },
        calculation_mistake: {
          count: mistakeCounts.calculation_mistake,
          percentage: totalMistakes > 0
            ? Math.round((mistakeCounts.calculation_mistake / totalMistakes) * 100)
            : 0,
          problems: mistakes.calculation_mistake,
          description: 'Arithmetic or procedural calculation error',
        },
        question_misinterpretation: {
          count: mistakeCounts.question_misinterpretation,
          percentage: totalMistakes > 0
            ? Math.round((mistakeCounts.question_misinterpretation / totalMistakes) * 100)
            : 0,
          problems: mistakes.question_misinterpretation,
          description: 'Student misunderstood what the question was asking',
        },
      },
      recommended_action: this.recommendAction(mistakeCounts),
    };
  }

  /**
   * Recommend learning actions based on mistake patterns
   * @param {Object} mistakeCounts - Count of each mistake type
   * @returns {string} Recommended action
   */
  static recommendAction(mistakeCounts) {
    const sorted = Object.entries(mistakeCounts).sort(([, a], [, b]) => b - a);
    const dominantMistake = sorted[0];

    if (dominantMistake[1] === 0) {
      return 'Continue with current learning pace - excellent performance!';
    }

    switch (dominantMistake[0]) {
      case 'concept_misunderstanding':
        return 'Review fundamental concepts and theory before attempting more problems';
      case 'calculation_mistake':
        return 'Practice more calculation drills to improve accuracy in procedures';
      case 'question_misinterpretation':
        return 'Work on reading comprehension and break down questions step-by-step';
      default:
        return 'Review recent material and practice more problems';
    }
  }

  /**
   * Analyze time patterns in problem solving
   * @param {Array} analyzedProblems - Analyzed problem data
   * @returns {Object} Time analysis statistics
   */
  static analyzeTimePatterns(analyzedProblems) {
    const times = analyzedProblems.map(p => p.solving_time);
    const correctTimes = analyzedProblems.filter(p => p.correct).map(p => p.solving_time);
    const incorrectTimes = analyzedProblems.filter(p => !p.correct).map(p => p.solving_time);

    const calculateStats = (times) => {
      if (times.length === 0) return null;
      const sorted = times.sort((a, b) => a - b);
      const sum = sorted.reduce((a, b) => a + b, 0);
      const avg = Math.round(sum / sorted.length);
      const median = sorted[Math.floor(sorted.length / 2)];
      const min = sorted[0];
      const max = sorted[sorted.length - 1];
      return { average: avg, median, min, max, count: sorted.length };
    };

    return {
      overall: calculateStats(times),
      correct_answers: calculateStats(correctTimes),
      incorrect_answers: calculateStats(incorrectTimes),
      pattern_insight: this.getTimePatternInsight(times, correctTimes),
    };
  }

  /**
   * Provide insight about time spending patterns
   * @param {Array} allTimes - All solving times
   * @param {Array} correctTimes - Times for correct answers
   * @returns {string} Insight message
   */
  static getTimePatternInsight(allTimes, correctTimes) {
    if (allTimes.length === 0) return 'No time data available';

    const avgAll = allTimes.reduce((a, b) => a + b, 0) / allTimes.length;
    const avgCorrect = correctTimes.length > 0
      ? correctTimes.reduce((a, b) => a + b, 0) / correctTimes.length
      : 0;

    if (avgCorrect > avgAll) {
      return 'Students take longer on correct answers - indicates thoughtful approach';
    } else if (avgCorrect < avgAll * 0.7) {
      return 'Correct answers are solved much faster - good problem recognition';
    } else {
      return 'Time spent is consistent - student maintains steady pace';
    }
  }
}

module.exports = LearningDataAnalyzer;
