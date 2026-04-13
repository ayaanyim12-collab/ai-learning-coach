/**
 * Learning Data Analyzer - API Testing Guide
 * Complete examples for testing the learning analysis API
 */

// ============================================================================
// FULL ANALYSIS API
// ============================================================================

/*
POST /api/analysis/analyze

Comprehensive analysis of student learning performance including:
- Accuracy metrics
- Weak concept detection
- Mistake pattern analysis
- Time analysis
*/

const fullAnalysisExample = {
  request: {
    method: 'POST',
    url: 'http://localhost:5000/api/analysis/analyze',
    headers: {
      'Content-Type': 'application/json'
    },
    body: {
      problems: [
        {
          problem_id: 'PROB_001',
          correct_or_wrong: true,
          solving_time: 45,
          concept_tag: 'algebra'
        },
        {
          problem_id: 'PROB_002',
          correct_or_wrong: true,
          solving_time: 52,
          concept_tag: 'algebra'
        },
        {
          problem_id: 'PROB_003',
          correct_or_wrong: false,
          solving_time: 120,
          concept_tag: 'algebra'
        },
        {
          problem_id: 'PROB_004',
          correct_or_wrong: false,
          solving_time: 15,
          concept_tag: 'algebra'
        },
        {
          problem_id: 'PROB_005',
          correct_or_wrong: true,
          solving_time: 80,
          concept_tag: 'calculus'
        }
      ]
    }
  },
  expectedResponse: {
    success: true,
    data: {
      summary: {
        total_problems: 5,
        correct_count: 3,
        incorrect_count: 2,
        overall_accuracy: 60
      },
      accuracy_metrics: {
        overall: 60,
        correct_count: 3,
        incorrect_count: 2,
        total_count: 5,
        by_concept: [
          {
            concept: 'algebra',
            accuracy: 50,
            correct_count: 2,
            total_count: 4
          },
          {
            concept: 'calculus',
            accuracy: 100,
            correct_count: 1,
            total_count: 1
          }
        ]
      },
      weak_concepts: [
        {
          concept: 'algebra',
          weakness_score: 50,
          accuracy: 50,
          total_attempts: 4,
          correct_attempts: 2,
          incorrect_attempts: 2,
          primary_mistake_type: 'calculation_mistake',
          average_solving_time: 58,
          severity: 'high'
        }
      ],
      mistake_patterns: {
        total_mistakes: 2,
        total_problems: 5,
        mistake_percentage: 40,
        by_type: {
          concept_misunderstanding: {
            count: 1,
            percentage: 50
          },
          calculation_mistake: {
            count: 1,
            percentage: 50
          },
          question_misinterpretation: {
            count: 0,
            percentage: 0
          }
        }
      },
      time_analysis: {
        overall: {
          average: 58,
          median: 52,
          min: 15,
          max: 120,
          count: 5
        }
      }
    },
    timestamp: '2024-04-12T10:30:00.000Z'
  }
};

// ============================================================================
// SINGLE PROBLEM ANALYSIS
// ============================================================================

/*
POST /api/analysis/single-problem

Analyzes a single problem attempt and classifies the mistake type.
*/

const singleProblemExample = {
  request: {
    method: 'POST',
    url: 'http://localhost:5000/api/analysis/single-problem',
    headers: {
      'Content-Type': 'application/json'
    },
    body: {
      problem_id: 'PROB_001',
      correct_or_wrong: false,
      solving_time: 25,
      concept_tag: 'calculus'
    }
  },
  expectedResponse: {
    success: true,
    data: {
      problem_id: 'PROB_001',
      correct: false,
      solving_time: 25,
      concept_tag: 'calculus',
      mistake_type: 'concept_misunderstanding',
      timestamp: '2024-04-12T10:30:00.000Z'
    }
  },
  explanation: 'Very quick solving time (25s) on complex topic (calculus) = concept misunderstanding'
};

// ============================================================================
// WEAK CONCEPTS DETECTION
// ============================================================================

/*
POST /api/analysis/weak-concepts

Identifies weak concepts where student is struggling most.
*/

const weakConceptsExample = {
  request: {
    method: 'POST',
    url: 'http://localhost:5000/api/analysis/weak-concepts',
    headers: {
      'Content-Type': 'application/json'
    },
    body: {
      problems: [
        {
          problem_id: 'PROB_001',
          correct_or_wrong: false,
          solving_time: 15,
          concept_tag: 'calculus'
        },
        {
          problem_id: 'PROB_002',
          correct_or_wrong: false,
          solving_time: 20,
          concept_tag: 'calculus'
        },
        {
          problem_id: 'PROB_003',
          correct_or_wrong: true,
          solving_time: 90,
          concept_tag: 'algebra'
        },
        {
          problem_id: 'PROB_004',
          correct_or_wrong: true,
          solving_time: 85,
          concept_tag: 'algebra'
        }
      ]
    }
  },
  expectedResponse: {
    success: true,
    data: {
      total_concepts: 2,
      weak_concepts_count: 1,
      weak_concepts: [
        {
          concept: 'calculus',
          weakness_score: 100,
          accuracy: 0,
          total_attempts: 2,
          correct_attempts: 0,
          incorrect_attempts: 2,
          primary_mistake_type: 'concept_misunderstanding',
          mistake_frequency: 2,
          average_solving_time: 18,
          severity: 'critical'
        }
      ]
    }
  }
};

// ============================================================================
// MISTAKE PATTERNS ANALYSIS
// ============================================================================

/*
POST /api/analysis/mistake-patterns

Analyzes the types of mistakes made and provides recommendations.
*/

const mistakePatternsExample = {
  request: {
    method: 'POST',
    url: 'http://localhost:5000/api/analysis/mistake-patterns',
    headers: {
      'Content-Type': 'application/json'
    },
    body: {
      problems: [
        {
          problem_id: 'PROB_001',
          correct_or_wrong: false,
          solving_time: 10,
          concept_tag: 'physics'
        },
        {
          problem_id: 'PROB_002',
          correct_or_wrong: false,
          solving_time: 350,
          concept_tag: 'physics'
        },
        {
          problem_id: 'PROB_003',
          correct_or_wrong: false,
          solving_time: 60,
          concept_tag: 'physics'
        },
        {
          problem_id: 'PROB_004',
          correct_or_wrong: true,
          solving_time: 75,
          concept_tag: 'physics'
        }
      ]
    }
  },
  expectedResponse: {
    success: true,
    data: {
      total_mistakes: 3,
      total_problems: 4,
      mistake_percentage: 75,
      by_type: {
        concept_misunderstanding: {
          count: 1,
          percentage: 33,
          problems: [
            {
              problem_id: 'PROB_001',
              concept: 'physics',
              solving_time: 10
            }
          ],
          description: 'Student lacks fundamental understanding of the concept'
        },
        calculation_mistake: {
          count: 1,
          percentage: 33,
          problems: [
            {
              problem_id: 'PROB_002',
              concept: 'physics',
              solving_time: 350
            }
          ],
          description: 'Arithmetic or procedural calculation error'
        },
        question_misinterpretation: {
          count: 1,
          percentage: 34,
          problems: [
            {
              problem_id: 'PROB_003',
              concept: 'physics',
              solving_time: 60
            }
          ],
          description: 'Student misunderstood what the question was asking'
        }
      },
      recommended_action: 'Review fundamental concepts and theory before attempting more problems'
    }
  }
};

// ============================================================================
// ACCURACY ANALYSIS
// ============================================================================

/*
POST /api/analysis/accuracy

Calculates detailed accuracy metrics.
*/

const accuracyExample = {
  request: {
    method: 'POST',
    url: 'http://localhost:5000/api/analysis/accuracy',
    headers: {
      'Content-Type': 'application/json'
    },
    body: {
      problems: [
        {
          problem_id: 'PROB_001',
          correct_or_wrong: true,
          solving_time: 45,
          concept_tag: 'algebra'
        },
        {
          problem_id: 'PROB_002',
          correct_or_wrong: true,
          solving_time: 50,
          concept_tag: 'algebra'
        },
        {
          problem_id: 'PROB_003',
          correct_or_wrong: false,
          solving_time: 120,
          concept_tag: 'geometry'
        },
        {
          problem_id: 'PROB_004',
          correct_or_wrong: true,
          solving_time: 80,
          concept_tag: 'geometry'
        }
      ]
    }
  },
  expectedResponse: {
    success: true,
    data: {
      overall: 75,
      correct_count: 3,
      incorrect_count: 1,
      total_count: 4,
      by_concept: [
        {
          concept: 'algebra',
          accuracy: 100,
          correct_count: 2,
          total_count: 2
        },
        {
          concept: 'geometry',
          accuracy: 50,
          correct_count: 1,
          total_count: 2
        }
      ]
    }
  }
};

// ============================================================================
// CURL COMMANDS FOR TESTING
// ============================================================================

const curlCommands = `
# 1. Full Analysis
curl -X POST http://localhost:5000/api/analysis/analyze \\
  -H "Content-Type: application/json" \\
  -d '{
    "problems": [
      {"problem_id": "P001", "correct_or_wrong": true, "solving_time": 45, "concept_tag": "algebra"},
      {"problem_id": "P002", "correct_or_wrong": false, "solving_time": 20, "concept_tag": "calculus"}
    ]
  }'

# 2. Single Problem
curl -X POST http://localhost:5000/api/analysis/single-problem \\
  -H "Content-Type: application/json" \\
  -d '{
    "problem_id": "P001",
    "correct_or_wrong": false,
    "solving_time": 25,
    "concept_tag": "calculus"
  }'

# 3. Weak Concepts
curl -X POST http://localhost:5000/api/analysis/weak-concepts \\
  -H "Content-Type: application/json" \\
  -d '{
    "problems": [
      {"problem_id": "P001", "correct_or_wrong": false, "solving_time": 15, "concept_tag": "calculus"},
      {"problem_id": "P002", "correct_or_wrong": false, "solving_time": 20, "concept_tag": "calculus"}
    ]
  }'

# 4. Mistake Patterns
curl -X POST http://localhost:5000/api/analysis/mistake-patterns \\
  -H "Content-Type: application/json" \\
  -d '{
    "problems": [
      {"problem_id": "P001", "correct_or_wrong": false, "solving_time": 10, "concept_tag": "physics"},
      {"problem_id": "P002", "correct_or_wrong": false, "solving_time": 350, "concept_tag": "physics"}
    ]
  }'

# 5. Accuracy
curl -X POST http://localhost:5000/api/analysis/accuracy \\
  -H "Content-Type: application/json" \\
  -d '{
    "problems": [
      {"problem_id": "P001", "correct_or_wrong": true, "solving_time": 45, "concept_tag": "algebra"},
      {"problem_id": "P002", "correct_or_wrong": false, "solving_time": 120, "concept_tag": "algebra"}
    ]
  }'
`;

// ============================================================================
// POSTMAN COLLECTION
// ============================================================================

const postmanCollection = {
  info: {
    name: 'Learning Data Analyzer API',
    schema: 'https://schema.getpostman.com/json/collection/v2.1.0/collection.json'
  },
  item: [
    {
      name: 'Full Analysis',
      request: fullAnalysisExample.request
    },
    {
      name: 'Single Problem',
      request: singleProblemExample.request
    },
    {
      name: 'Weak Concepts',
      request: weakConceptsExample.request
    },
    {
      name: 'Mistake Patterns',
      request: mistakePatternsExample.request
    },
    {
      name: 'Accuracy Analysis',
      request: accuracyExample.request
    }
  ]
};

module.exports = {
  fullAnalysisExample,
  singleProblemExample,
  weakConceptsExample,
  mistakePatternsExample,
  accuracyExample,
  curlCommands,
  postmanCollection
};
