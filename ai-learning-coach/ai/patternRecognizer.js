// Pattern Recognition Module
// Identifies learning patterns and behavioral trends

class PatternRecognizer {
  
  /**
   * Analyze temporal patterns - when student performs best
   */
  static analyzeTemporalPatterns(problemHistory) {
    const patterns = {
      byHour: {},
      byDay: {},
      streaks: [],
    };

    problemHistory.forEach(entry => {
      const date = new Date(entry.solvedAt);
      const hour = date.getHours();
      const day = date.toLocaleDateString();

      // Track performance by time of day
      if (!patterns.byHour[hour]) {
        patterns.byHour[hour] = { solved: 0, correct: 0 };
      }
      patterns.byHour[hour].solved++;
      if (entry.isCorrect) patterns.byHour[hour].correct++;

      // Track performance by day
      if (!patterns.byDay[day]) {
        patterns.byDay[day] = { solved: 0, correct: 0 };
      }
      patterns.byDay[day].solved++;
      if (entry.isCorrect) patterns.byDay[day].correct++;
    });

    return patterns;
  }

  /**
   * Identify consecutive correct/incorrect answers
   */
  static detectStreak(problemHistory, type = 'correct') {
    let currentStreak = 0;
    let maxStreak = 0;
    const streaks = [];

    problemHistory.forEach(entry => {
      const isMatch = type === 'correct' ? entry.isCorrect : !entry.isCorrect;
      if (isMatch) {
        currentStreak++;
        maxStreak = Math.max(maxStreak, currentStreak);
      } else {
        if (currentStreak > 0) {
          streaks.push(currentStreak);
        }
        currentStreak = 0;
      }
    });

    return { maxStreak, currentStreak, averageStreak: streaks.length > 0 ? streaks.reduce((a, b) => a + b) / streaks.length : 0 };
  }

  /**
   * Identify difficulty mastery level
   */
  static analyzeDifficultyMastery(problemHistory) {
    const difficulties = { easy: [], medium: [], hard: [] };

    problemHistory.forEach(entry => {
      const diff = entry.difficulty || 'medium';
      if (difficulties[diff]) {
        difficulties[diff].push(entry.isCorrect ? 1 : 0);
      }
    });

    const mastery = {};
    Object.entries(difficulties).forEach(([level, results]) => {
      if (results.length > 0) {
        const accuracy = (results.reduce((a, b) => a + b) / results.length) * 100;
        mastery[level] = {
          attempted: results.length,
          accuracy: Math.round(accuracy),
          readyForNext: accuracy >= 75,
        };
      }
    });

    return mastery;
  }

  /**
   * Time analysis - optimal study duration
   */
  static analyzeOptimalStudyDuration(problemHistory) {
    const sessionDurations = [];
    let currentSession = [];

    problemHistory.forEach((entry, index) => {
      const prevTimestamp = index > 0 ? new Date(problemHistory[index - 1].solvedAt) : new Date(entry.solvedAt);
      const currentTimestamp = new Date(entry.solvedAt);
      const diffInMinutes = (currentTimestamp - prevTimestamp) / (1000 * 60);

      if (diffInMinutes < 30) {
        currentSession.push(entry);
      } else {
        if (currentSession.length > 0) {
          sessionDurations.push(currentSession);
        }
        currentSession = [entry];
      }
    });

    return {
      averageSessionLength: sessionDurations.length > 0 ? Math.round(sessionDurations.reduce((a, b) => a + b.length, 0) / sessionDurations.length) : 0,
      longestSession: Math.max(...sessionDurations.map(s => s.length)),
      mostProductive: this.findMostProductiveSession(sessionDurations),
    };
  }

  static findMostProductiveSession(sessions) {
    let best = { length: 0, accuracy: 0 };
    sessions.forEach(session => {
      const accuracy = (session.filter(s => s.isCorrect).length / session.length) * 100;
      if (accuracy > best.accuracy) {
        best = { length: session.length, accuracy: Math.round(accuracy) };
      }
    });
    return best;
  }
}

module.exports = PatternRecognizer;
