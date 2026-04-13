// Learning Coach AI Module
// Provides adaptive learning strategies and personalized guidance

class LearningCoach {
  
  /**
   * Generate personalized study recommendations
   */
  static generateStudyRecommendations(studentProfile) {
    const {
      weakAreas,
      learningStyle,
      availableHoursPerDay,
      targetDate,
      currentAccuracy,
    } = studentProfile;

    const recommendations = {
      studySessions: this.planStudySessions(availableHoursPerDay, weakAreas.length),
      resources: this.recommendResources(learningStyle, weakAreas),
      practiceProblems: this.suggestPracticeProblems(weakAreas, currentAccuracy),
      reviewSchedule: this.generateReviewSchedule(targetDate),
      motivationTips: this.generateMotivationTips(currentAccuracy),
    };

    return recommendations;
  }

  /**
   * Create adaptive difficulty progression
   */
  static createAdaptiveDifficultyPath(currentLevel, targetLevel, sessionCount) {
    const progression = [];
    const difficultyLevels = ['beginner', 'easy', 'medium', 'hard', 'expert'];
    const startIndex = difficultyLevels.indexOf(currentLevel);
    const endIndex = difficultyLevels.indexOf(targetLevel);
    
    const step = (endIndex - startIndex) / Math.max(sessionCount - 1, 1);
    
    for (let i = 0; i < sessionCount; i++) {
      const levelIndex = Math.round(startIndex + (step * i));
      progression.push(difficultyLevels[Math.min(levelIndex, difficultyLevels.length - 1)]);
    }

    return progression;
  }

  /**
   * Identify optimal learning time
   */
  static identifyOptimalLearningTime(historicalData) {
    const timePerformance = {};

    historicalData.forEach(entry => {
      const hour = new Date(entry.solvedAt).getHours();
      if (!timePerformance[hour]) {
        timePerformance[hour] = { sessions: 0, accuracy: 0 };
      }
      timePerformance[hour].sessions++;
      if (entry.isCorrect) timePerformance[hour].accuracy++;
    });

    let bestHour = 0;
    let bestAccuracy = 0;
    
    Object.entries(timePerformance).forEach(([hour, data]) => {
      const accuracy = data.accuracy / data.sessions;
      if (accuracy > bestAccuracy && data.sessions >= 3) {
        bestAccuracy = accuracy;
        bestHour = parseInt(hour);
      }
    });

    return {
      optimalHour: bestHour,
      optimalAccuracy: Math.round(bestAccuracy * 100),
      recommendation: `You perform best around ${bestHour}:00. Consider scheduling study sessions then.`,
    };
  }

  /**
   * Generate motivational content based on progress
   */
  static generateMotivationalContent(progress) {
    const motivationTiers = {
      beginner: "You're just getting started! Every problem solved is progress.",
      intermediate: "Great work! You're building momentum. Keep it up!",
      advanced: "Impressive progress! You're mastering these concepts.",
      expert: "Outstanding! You've reached an excellent level. Help others learn!",
    };

    const tier = progress < 30 ? 'beginner' : progress < 60 ? 'intermediate' : progress < 85 ? 'advanced' : 'expert';
    
    return {
      motivationalMessage: motivationTiers[tier],
      nextMilestone: Math.ceil(progress / 10) * 10 + 10,
      progressPercentage: Math.round(progress),
    };
  }

  /**
   * Helper methods
   */
  static planStudySessions(hoursPerDay, numTopics) {
    const sessionLength = Math.max(30, Math.floor((hoursPerDay * 60) / (numTopics + 1)));
    const sessions = [];
    
    for (let i = 0; i < numTopics; i++) {
      sessions.push({
        duration: sessionLength,
        topic: `Focus Area ${i + 1}`,
        type: ['theory', 'practice', 'review'][i % 3],
      });
    }

    return sessions;
  }

  static recommendResources(style, topics) {
    const resourceTypes = {
      visual: ['videos', 'diagrams', 'infographics'],
      auditory: ['lectures', 'podcasts', 'discussions'],
      kinesthetic: ['interactive', 'simulations', 'practice'],
    };

    return {
      preferredFormats: resourceTypes[style] || resourceTypes.visual,
      topics: topics.map(topic => ({
        name: topic,
        resources: ['textbook', 'video', 'practice problems'],
      })),
    };
  }

  static suggestPracticeProblems(weakAreas, accuracy) {
    return weakAreas.map(area => ({
      topic: area,
      difficulty: accuracy < 50 ? 'easy' : accuracy < 70 ? 'medium' : 'hard',
      recommendedCount: accuracy < 50 ? 20 : accuracy < 70 ? 15 : 10,
    }));
  }

  static generateReviewSchedule(targetDate) {
    const schedule = [];
    const today = new Date();
    const daysUntilTarget = Math.ceil((new Date(targetDate) - today) / (1000 * 60 * 60 * 24));
    
    // Spaced repetition schedule
    const intervals = [1, 3, 7, 14, 30];
    
    intervals.forEach(interval => {
      if (interval <= daysUntilTarget) {
        const reviewDate = new Date(today);
        reviewDate.setDate(reviewDate.getDate() + interval);
        schedule.push({
          date: reviewDate.toISOString().split('T')[0],
          type: 'review',
          focus: 'weak areas',
        });
      }
    });

    return schedule;
  }

  static generateMotivationTips(accuracy) {
    const tips = [
      "Take breaks every 25 minutes to maintain focus",
      "Review previous mistakes before learning new concepts",
      "Teach what you've learned to someone else",
      "Celebrate small victories to stay motivated",
      "Maintain a consistent study schedule",
      "Track your progress visually on a chart",
      "Join study groups for collaborative learning",
      "Reward yourself after completing milestones",
    ];

    return tips.slice(0, Math.max(3, Math.floor(accuracy / 30)));
  }
}

module.exports = LearningCoach;
