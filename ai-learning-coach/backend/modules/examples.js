/**
 * Learning Data Analyzer - Example Usage and Test Data
 * Shows how to use the LearningDataAnalyzer module
 */

const LearningDataAnalyzer = require('./LearningDataAnalyzer');

/**
 * SAMPLE DATA: Student learning attempts
 */
const sampleStudentData = [
  // Algebra problems
  {
    problem_id: 'PROB_001',
    correct_or_wrong: true,
    solving_time: 45,
    concept_tag: 'algebra',
  },
  {
    problem_id: 'PROB_002',
    correct_or_wrong: true,
    solving_time: 52,
    concept_tag: 'algebra',
  },
  {
    problem_id: 'PROB_003',
    correct_or_wrong: false,
    solving_time: 120,
    concept_tag: 'algebra',
  },
  {
    problem_id: 'PROB_004',
    correct_or_wrong: false,
    solving_time: 15,
    concept_tag: 'algebra',
  },

  // Calculus problems
  {
    problem_id: 'PROB_005',
    correct_or_wrong: true,
    solving_time: 80,
    concept_tag: 'calculus',
  },
  {
    problem_id: 'PROB_006',
    correct_or_wrong: false,
    solving_time: 20,
    concept_tag: 'calculus',
  },
  {
    problem_id: 'PROB_007',
    correct_or_wrong: false,
    solving_time: 200,
    concept_tag: 'calculus',
  },
  {
    problem_id: 'PROB_008',
    correct_or_wrong: true,
    solving_time: 75,
    concept_tag: 'calculus',
  },

  // Physics problems
  {
    problem_id: 'PROB_009',
    correct_or_wrong: false,
    solving_time: 10,
    concept_tag: 'physics',
  },
  {
    problem_id: 'PROB_010',
    correct_or_wrong: true,
    solving_time: 90,
    concept_tag: 'physics',
  },
  {
    problem_id: 'PROB_011',
    correct_or_wrong: false,
    solving_time: 250,
    concept_tag: 'physics',
  },
  {
    problem_id: 'PROB_012',
    correct_or_wrong: true,
    solving_time: 85,
    concept_tag: 'physics',
  },

  // Geometry problems
  {
    problem_id: 'PROB_013',
    correct_or_wrong: true,
    solving_time: 40,
    concept_tag: 'geometry',
  },
  {
    problem_id: 'PROB_014',
    correct_or_wrong: true,
    solving_time: 45,
    concept_tag: 'geometry',
  },
  {
    problem_id: 'PROB_015',
    correct_or_wrong: true,
    solving_time: 50,
    concept_tag: 'geometry',
  },
];

/**
 * Run full analysis example
 */
function runFullAnalysisExample() {
  console.log('='.repeat(80));
  console.log('LEARNING DATA ANALYZER - FULL ANALYSIS EXAMPLE');
  console.log('='.repeat(80));
  console.log();

  try {
    const analysis = LearningDataAnalyzer.analyzeStudentPerformance(sampleStudentData);

    console.log('📊 ANALYSIS RESULTS');
    console.log('-'.repeat(80));
    console.log(JSON.stringify(analysis, null, 2));
    console.log();

    return analysis;
  } catch (error) {
    console.error('❌ Analysis Error:', error.message);
  }
}

/**
 * Run single problem analysis example
 */
function runSingleProblemExample() {
  console.log('='.repeat(80));
  console.log('SINGLE PROBLEM ANALYSIS EXAMPLE');
  console.log('='.repeat(80));
  console.log();

  const singleProblem = {
    problem_id: 'PROB_TEST_001',
    correct_or_wrong: false,
    solving_time: 25,
    concept_tag: 'calculus',
  };

  console.log('Input Problem:');
  console.log(JSON.stringify(singleProblem, null, 2));
  console.log();

  try {
    const result = LearningDataAnalyzer.analyzeProblem(singleProblem);
    console.log('Analysis Result:');
    console.log(JSON.stringify(result, null, 2));
    console.log();
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

/**
 * Run accuracy analysis example
 */
function runAccuracyAnalysisExample() {
  console.log('='.repeat(80));
  console.log('ACCURACY ANALYSIS EXAMPLE');
  console.log('='.repeat(80));
  console.log();

  try {
    const analyzedProblems = sampleStudentData.map(p =>
      LearningDataAnalyzer.analyzeProblem(p)
    );

    const accuracy = LearningDataAnalyzer.calculateAccuracy(analyzedProblems);
    console.log('Accuracy Metrics:');
    console.log(JSON.stringify(accuracy, null, 2));
    console.log();
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

/**
 * Run weak concepts detection example
 */
function runWeakConceptsExample() {
  console.log('='.repeat(80));
  console.log('WEAK CONCEPTS DETECTION EXAMPLE');
  console.log('='.repeat(80));
  console.log();

  try {
    const analyzedProblems = sampleStudentData.map(p =>
      LearningDataAnalyzer.analyzeProblem(p)
    );

    const weakConcepts = LearningDataAnalyzer.detectWeakConcepts(analyzedProblems);
    console.log('Weak Concepts:');
    console.log(JSON.stringify(weakConcepts, null, 2));
    console.log();
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

/**
 * Run mistake patterns example
 */
function runMistakePatternsExample() {
  console.log('='.repeat(80));
  console.log('MISTAKE PATTERNS ANALYSIS EXAMPLE');
  console.log('='.repeat(80));
  console.log();

  try {
    const analyzedProblems = sampleStudentData.map(p =>
      LearningDataAnalyzer.analyzeProblem(p)
    );

    const patterns = LearningDataAnalyzer.analyzeMistakePatterns(analyzedProblems);
    console.log('Mistake Patterns:');
    console.log(JSON.stringify(patterns, null, 2));
    console.log();
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

/**
 * Run time analysis example
 */
function runTimeAnalysisExample() {
  console.log('='.repeat(80));
  console.log('TIME PATTERNS ANALYSIS EXAMPLE');
  console.log('='.repeat(80));
  console.log();

  try {
    const analyzedProblems = sampleStudentData.map(p =>
      LearningDataAnalyzer.analyzeProblem(p)
    );

    const timeAnalysis = LearningDataAnalyzer.analyzeTimePatterns(analyzedProblems);
    console.log('Time Analysis:');
    console.log(JSON.stringify(timeAnalysis, null, 2));
    console.log();
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

/**
 * Run all examples
 */
function runAllExamples() {
  runFullAnalysisExample();
  runSingleProblemExample();
  runAccuracyAnalysisExample();
  runWeakConceptsExample();
  runMistakePatternsExample();
  runTimeAnalysisExample();

  console.log('='.repeat(80));
  console.log('✅ ALL EXAMPLES COMPLETED');
  console.log('='.repeat(80));
}

/**
 * Export examples for testing
 */
module.exports = {
  sampleStudentData,
  runFullAnalysisExample,
  runSingleProblemExample,
  runAccuracyAnalysisExample,
  runWeakConceptsExample,
  runMistakePatternsExample,
  runTimeAnalysisExample,
  runAllExamples,
};

// Run all examples if this file is executed directly
if (require.main === module) {
  runAllExamples();
}
