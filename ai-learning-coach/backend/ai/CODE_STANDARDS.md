# AIExplainer Code Standards & Best Practices

## JavaScript Style Guide

### Naming Conventions

```javascript
// ✅ GOOD: Clear, descriptive names
const CONFIG = { ... };                    // Constants: UPPER_SNAKE_CASE
const mistakeTypes = { ... };              // Objects: camelCase
const generateExplanation = () => { };     // Methods: camelCase, verbs
const explainCorrectConcept = () => { };   // Methods: Descriptive verbs
const _privateMethod = () => { };          // Private: prefix with _
const studentAnswer = '5';                 // Variables: camelCase, nouns

// ❌ AVOID: Ambiguous or non-descriptive names
const data = { ... };                      // Too generic
const info = { ... };                      // Too vague
const m = { ... };                         // Single letter
const generateStuff = () => { };           // Non-descriptive verb
```

### Method Naming Patterns

```javascript
// Getters (return data)
getFundamentalPrinciple()
getCommonConfusion()
getRecommendedResources()
getQuickExplanation()

// Identification methods
identifyCommonMistakes()
analyzeWrongAnswer()
extractKeyLessons()

// Generation methods
generateExplanation()
generateSimilarProblem()
generateEncouragement()
generateBatchExplanations()

// Description/parsing methods
describeError()
explainCorrectConcept()

// Validation/private methods
_validateProblemData()
_getConceptContent()
_getProblemLibrary()
```

### Comments & Documentation

#### JSDoc Standard (REQUIRED for all public methods)

```javascript
/**
 * [One-line summary of what the function does]
 * 
 * [Detailed explanation if needed]
 * - Point 1
 * - Point 2
 * 
 * @param {Type} paramName - [What this parameter is and how it's used]
 * @param {Type} [optionalParam] - [Optional parameter with default]
 * @returns {Type} [What the function returns]
 * @throws {Error} [What errors it might throw and when]
 * 
 * @example
 * // Example usage
 * const result = methodName(arg1, arg2);
 * console.log(result);
 * 
 * @private [Optional: Mark private methods]
 * @static [Optional: Mark static methods]
 */
```

#### Good JSDoc Example

```javascript
/**
 * Generate comprehensive explanation for incorrect answer
 * 
 * Orchestrates the entire explanation workflow by calling specialized methods
 * for each component (analysis, concept, resources, etc). Validates input data
 * and ensures all 6 core sections are present.
 * 
 * @param {Object} problemData - The problem and answer information
 * @param {string} problemData.problemId - Unique identifier for the problem
 * @param {string} problemData.concept - Academic concept (algebra, geometry, etc)
 * @param {string} problemData.difficulty - Problem difficulty (easy/medium/hard)
 * @param {*} problemData.studentAnswer - The student's submitted answer
 * @param {*} problemData.correctAnswer - The correct answer
 * 
 * @returns {Object} Comprehensive explanation with 6 sections:
 *   - wrongAnswerAnalysis: Why answer was wrong
 *   - conceptExplanation: Educational explanation
 *   - practiceProblem: Similar problem for practice
 *   - resources: Recommended learning materials
 *   - keyTakeaways: Key learnings (4 total)
 *   - encouragement: Motivational message
 * 
 * @throws {Error} If required fields are missing or invalid
 * 
 * @example
 * const explanation = AIExplainer.generateExplanation({
 *   problemId: '123',
 *   concept: 'algebra',
 *   difficulty: 'medium',
 *   studentAnswer: '5',
 *   correctAnswer: '3'
 * });
 */
static generateExplanation(problemData) {
  // Implementation
}
```

#### Inline Comments

```javascript
// Good: Explain WHY, not WHAT
// Check if answers are numerically very close (within 1 cent for money problems)
// This suggests a careless mistake rather than conceptual misunderstanding
if (difference < CONFIG.NUMERICAL_PRECISION) {
  mistakeType = CONFIG.MISTAKE_TYPES.CARELESS_MISTAKE;
}

// Bad: Repeats what code already says
// Add 5 to x
x = x + 5;

// Good: Explain confusing logic
// Heuristic 1: Check if answers are numerically very close
// This is a strong indicator of careless mistakes (typo, off-by-one, etc)
// More accurate than problem-type-based classification for near-misses
const difference = Math.abs(studentNum - correctNum);
if (difference < CONFIG.NUMERICAL_PRECISION) {
  return CONFIG.MISTAKE_TYPES.CARELESS_MISTAKE;
}
```

### Code Organization

#### File Structure

```javascript
/**
 * Module header with description
 * @module
 * @version
 * @author
 */

// 1. Imports (if any)
// const someModule = require('./path');

// 2. Configuration constants
const CONFIG = { ... };

// 3. Main class definition
class AIExplainer {
  // 3a. Public static methods (in logical order)
  static generateExplanation() { }
  static analyzeWrongAnswer() { }
  
  // 3b. Private static methods (after public)
  static _validateProblemData() { }
  static _getConceptContent() { }
}

// 4. Module export
module.exports = AIExplainer;

// 5. Documentation footer
/**
 * Module description, usage, and future plans
 */
```

### Error Handling

```javascript
// ✅ GOOD: Specific error messages with context
static _validateProblemData(problemData) {
  const required = ['concept', 'difficulty', 'studentAnswer', 'correctAnswer'];
  
  for (const field of required) {
    if (!problemData[field]) {
      throw new Error(`Missing required field: ${field}`);
    }
  }
  
  if (!Object.values(CONFIG.DIFFICULTY_LEVELS).includes(problemData.difficulty)) {
    throw new Error(`Invalid difficulty level: ${problemData.difficulty}`);
  }
}

// ❌ AVOID: Generic errors without context
if (!problemData) throw new Error('Invalid input');
if (problemData.difficulty) throw new Error('Error');

// ✅ GOOD: Fail-safe defaults
const conceptKey = Object.keys(conceptLibrary).find(
  key => concept.toLowerCase().includes(key)
) || 'algebra';  // Default to algebra if not found

// ❌ AVOID: Silent failures
const conceptKey = Object.keys(conceptLibrary).find(
  key => concept.toLowerCase().includes(key)
);  // Returns undefined if not found - bug!
```

### Conditional Logic

```javascript
// ✅ GOOD: Clear, readable conditions
const explanationLevel = (difficulty === CONFIG.DIFFICULTY_LEVELS.EASY) 
  ? 'simple' 
  : 'advance';

// ✅ GOOD: Early returns reduce nesting
static processAnswer(studentAnswer, correctAnswer, problemType) {
  if (isNaN(studentAnswer) || isNaN(correctAnswer)) {
    return CONFIG.MISTAKE_TYPES.CALCULATION_ERROR;
  }
  
  const difference = Math.abs(studentAnswer - correctAnswer);
  if (difference < CONFIG.NUMERICAL_PRECISION) {
    return CONFIG.MISTAKE_TYPES.CARELESS_MISTAKE;
  }
  
  // More logic...
}

// ❌ AVOID: Deep nesting
if (isDefined) {
  if (isValid) {
    if (isReady) {
      // Code here
    }
  }
}
```

### Constants & Configuration

```javascript
// ✅ GOOD: CONFIG object with organized sections
const CONFIG = {
  CONCEPTS: {
    ALGEBRA: 'algebra',
    GEOMETRY: 'geometry',
    // ...
  },
  MISTAKE_TYPES: {
    CALCULATION_ERROR: 'calculation_error',
    // ...
  },
  // Use with CONFIG.CONCEPTS.ALGEBRA
};

// ✅ GOOD: Magic numbers extracted to named constants
const NUMERICAL_PRECISION = 0.01;
const TAKEAWAY_COUNT = 4;

// ❌ AVOID: Magic numbers in code
if (Math.abs(studentAnswer - correctAnswer) < 0.01) { }
return takeaways.slice(0, 4);

// ❌ AVOID: Global constants (pollutes namespace)
global.NUMERICAL_PRECISION = 0.01;
```

### Array & Object Operations

```javascript
// ✅ GOOD: Descriptive method names and clear logic
const conceptProblems = this._getProblemLibrary()[conceptKey];
const selectedProblem = conceptProblems[
  Math.floor(Math.random() * conceptProblems.length)
];

// ✅ GOOD: Use find() with clear predicate
const conceptKey = Object.keys(conceptLibrary).find(
  key => concept.toLowerCase().includes(key)
);

// ✅ GOOD: Use map() for transformations
const explanations = problemsData.map(problem => 
  this.generateExplanation(problem)
);

// ❌ AVOID: Complex nested operations
const result = arr.reduce((acc, item) => {
  if (item.type === 'algebra') {
    return acc.concat(item.data.map(d => d.value));
  }
  return acc;
}, []);
// Better: Break into helper methods
```

## Testing Standards

### Test Structure

```javascript
describe('AIExplainer', () => {
  describe('generateExplanation', () => {
    it('should return explanation with all required sections', () => {
      // Arrange
      const problemData = {
        problemId: '1',
        concept: 'algebra',
        difficulty: 'medium',
        studentAnswer: '5',
        correctAnswer: '3',
        problemType: 'calculation'
      };
      
      // Act
      const result = AIExplainer.generateExplanation(problemData);
      
      // Assert
      expect(result.wrongAnswerAnalysis).toBeDefined();
      expect(result.conceptExplanation).toBeDefined();
      expect(result.practiceProblem).toBeDefined();
      expect(result.resources).toBeDefined();
      expect(result.keyTakeaways).toBeDefined();
      expect(result.encouragement).toBeDefined();
    });
    
    it('should throw error when required fields are missing', () => {
      expect(() => {
        AIExplainer.generateExplanation({ concept: 'algebra' });
      }).toThrow('Missing required field');
    });
  });
});
```

### Test Naming

```javascript
// ✅ GOOD: Descriptive test names that explain expected behavior
it('should identify careless mistake when answers are numerically close', () => { });
it('should adapt explanation complexity based on difficulty level', () => { });
it('should throw error when concept is missing', () => { });

// ❌ AVOID: Vague test names
it('should work', () => { });
it('tests generateExplanation', () => { });
it('throws error', () => { });
```

## Performance Guidelines

### Time Complexity

```javascript
// ✅ GOOD: O(1) for single operations
static generateExplanation(problemData) {
  // No loops, direct lookups, fixed operations
  // Time: ~100ms
}

// ✅ GOOD: O(n) for batch with clear intent
static generateBatchExplanations(problemsData) {
  return problemsData.map(problem => this.generateExplanation(problem));
  // Time: O(n) * 100ms per problem
}

// ❌ AVOID: Hidden complexity
static generateExplanation(problemData) {
  // If concept lookup is O(n), total becomes O(n)
  for (let key in conceptLibrary) {
    if (key.includes(problemData.concept)) {
      // Found it
    }
  }
}
```

### Memory Efficiency

```javascript
// ✅ GOOD: Return only what's needed
static getQuickExplanation(problemData) {
  // Generates full explanation but returns only core parts
  const full = this.generateExplanation(problemData);
  return {
    wrongAnswer: full.wrongAnswerAnalysis.studentAnswer,
    correctAnswer: full.wrongAnswerAnalysis.correctAnswer,
    mistakeType: full.wrongAnswerAnalysis.mistakeType,
    whyWrong: full.wrongAnswerAnalysis.whatWentWrong,
    keyLearning: full.keyTakeaways[0],
    nextProblem: full.practiceProblem
  };
}

// ❌ AVOID: Creating unnecessary copies
static getQuickExplanation(problemData) {
  return JSON.parse(JSON.stringify(this.generateExplanation(problemData)));
}
```

## Maintenance Best Practices

### When to Update Which Section

```javascript
// New Mistake Type: Update identifyCommonMistakes()
// New Concept: Add to _getConceptContent()
// New Academic Domain: Add to multiple _get*() methods
// New Problem Example: Update _getProblemLibrary()
// New Resource: Update getRecommendedResources()

// Systematic: Use "Find & Replace" across all sections
// for consistency (e.g., when renaming a concept)
```

### Backwards Compatibility

```javascript
// ✅ GOOD: Maintain backwards compatibility
static identifyCommonMistakes(studentAnswer, correctAnswer, problemType, concept) {
  // New parameter? Make optional with default
  problemType = problemType || 'unknown';
  
  // Don't break existing calls
  // Old: identifyCommonMistakes(ans1, ans2, type)
  // New: identifyCommonMistakes(ans1, ans2, type, concept)  ✓ Works!
}

// ❌ AVOID: Breaking changes
// Don't change method signatures without migration
// Don't change return object structure unexpectedly
// Don't remove CONFIG properties
```

### Code Review Checklist

- [ ] All public methods have JSDoc comments
- [ ] Method names are descriptive verbs
- [ ] Variable names are nouns (clear intent)
- [ ] Constants are in CONFIG object
- [ ] Error messages are specific and helpful
- [ ] Private methods prefixed with `_`
- [ ] No magic numbers in code
- [ ] Fail-safe defaults instead of crashes
- [ ] O(1) or O(n) complexity (no nested loops)
- [ ] Backwards compatibility maintained
- [ ] Tests added/updated
- [ ] No console.log() in production code

## Common Patterns

### Concept Lookup Pattern

```javascript
// Used throughout to find concepts safely
const conceptKey = Object.keys(libraryObject).find(
  key => concept.toLowerCase().includes(key)
) || 'algebra';  // Always has fallback

return libraryObject[conceptKey] || libraryObject['algebra'];
```

### Configuration-Based Conditionals

```javascript
// Instead of: if (difficulty === 'easy') ...
// Use: if (difficulty === CONFIG.DIFFICULTY_LEVELS.EASY) ...

// Benefits:
// - Typo-resistant (uses constant reference)
// - Centralized (one place to update)
// - Self-documenting (clearer intent)
// - IDE auto-completion works
```

### Random Selection Pattern

```javascript
const items = this._getLibrary()[key];
const selected = items[Math.floor(Math.random() * items.length)];
```

## Anti-Patterns (DON'Ts)

```javascript
// ❌ DON'T: Modify input parameters
static generateExplanation(problemData) {
  problemData.processed = true;  // Never do this!
}

// ❌ DON'T: Use callback hell
static process(cb) {
  getData((err, data) => {
    processData(data, (err, result) => {
      // Deep nesting...
    });
  });
}
// Use: Promises or async/await

// ❌ DON'T: Mix concerns
static method() {
  // Don't do database operations in business logic
  // Don't do UI in backend code
  // Keep layers separated
}

// ❌ DON'T: Create side effects
static generateExplanation(problemData) {
  console.log(problemData);  // Logging is OK
  fs.writeFile(...);         // Writing files is NOT OK
  global.state = ...;        // Modifying global state is NOT OK
}

// ❌ DON'T: Use eval() or dynamic code execution
const result = eval(codeString);  // NEVER!

// ❌ DON'T: Hard-code strings
if (type === 'calculation_error') { }  // Use CONFIG.MISTAKE_TYPES
```

## Documentation Standards

Every code change should include:

1. **What**: Clear description of what was changed
2. **Why**: Reason for the change
3. **How**: Summary of implementation
4. **Testing**: How to verify it works

```
// Example commit message:
// 
// Add ML-based mistake classification
// 
// What: Replaced heuristic mistake classification
//       with trained ML model for 95%+ accuracy
// 
// Why: Heuristic approach limited to 70% accuracy
//      ML model provides better error detection
// 
// How: Integrated TensorFlow.js model into
//      identifyCommonMistakes() method
// 
// Testing: Added 20 test cases covering edge cases
//          Accuracy verified against validation set
//          No performance regression (<200ms)
```

---

**Remember:** The best code is code that's easy to understand and maintain. Clarity > Cleverness.

**Last Updated:** December 2024
**Version:** 1.0
**Status:** Active
