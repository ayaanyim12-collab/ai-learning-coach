# AIExplainer Quick Reference Guide

## 🚀 Quick Start

### Basic Usage

```javascript
const AIExplainer = require('./ai/AIExplainer');

// Generate full explanation
const explanation = AIExplainer.generateExplanation({
  problemId: '123',
  problemTitle: 'Solve: 2x + 5 = 13',
  concept: 'algebra',
  difficulty: 'medium',
  studentAnswer: '5',
  correctAnswer: '4',
  problemType: 'calculation'
});

// Get quick summary
const quickExp = AIExplainer.getQuickExplanation({...});

// Batch process multiple
const batch = AIExplainer.generateBatchExplanations([
  {...}, {...}, {...}
]);
```

---

## 📖 Core Methods

### 1. generateExplanation(problemData) → Object
**Purpose:** Main entry point for generating complete explanations
**Time:** ~100ms
**Returns:** All 6 explanation sections

```javascript
AIExplainer.generateExplanation({
  problemId: string,
  problemTitle: string,
  concept: string,           // 'algebra', 'geometry', etc
  difficulty: string,        // 'easy', 'medium', 'hard'
  studentAnswer: any,
  correctAnswer: any,
  problemType: string        // 'calculation', 'conceptual', etc
})
```

### 2. analyzeWrongAnswer(studentAnswer, correctAnswer, ...) → Object
**Purpose:** Identify and describe the mistake
**Called By:** generateExplanation() automatically
**Available Because:** Public method for independent use

### 3. explainCorrectConcept(concept, correctAnswer, ...) → Object
**Purpose:** Educational explanation of correct approach
**Difficulty Adaptive:** Yes (simple vs advance)
**Available Because:** Can be called independently

### 4. generateSimilarProblem(concept, ...) → Object
**Purpose:** Create practice problem for reinforcement
**Variety:** Randomized selection from problem library
**Time Estimate:** Based on difficulty (5-15 min)

### 5. getRecommendedResources(concept) → Array
**Purpose:** Return 3 resources (video, interactive, practice)
**Format:** Array of {type, title, duration}

### 6. extractKeyLessons(concept, ...) → Array
**Purpose:** Generate 4 key takeaways
**Standard:** Always 4 lessons per explanation

### 7. generateEncouragement(difficulty) → Object
**Purpose:** Motivational message adapted to difficulty
**Content:** Message, tip, next step, progress note

---

## ⚙️ Configuration Constants

### Access Configuration

```javascript
CONFIG.DIFFICULTY_LEVELS.EASY      // 'easy'
CONFIG.DIFFICULTY_LEVELS.MEDIUM    // 'medium'
CONFIG.DIFFICULTY_LEVELS.HARD      // 'hard'

CONFIG.MISTAKE_TYPES.CALCULATION_ERROR          // 'calculation_error'
CONFIG.MISTAKE_TYPES.CONCEPT_MISUNDERSTANDING   // 'concept_misunderstanding'
CONFIG.MISTAKE_TYPES.FORMULA_MISAPPLICATION     // 'formula_misapplication'
CONFIG.MISTAKE_TYPES.LOGIC_ERROR                // 'logic_error'
CONFIG.MISTAKE_TYPES.CARELESS_MISTAKE           // 'careless_mistake'

CONFIG.CONCEPTS.ALGEBRA             // 'algebra'
CONFIG.CONCEPTS.GEOMETRY            // 'geometry'
CONFIG.CONCEPTS.CALCULUS            // 'calculus'
CONFIG.CONCEPTS.PHYSICS             // 'physics'
CONFIG.CONCEPTS.TRIGONOMETRY        // 'trigonometry'
CONFIG.CONCEPTS.STATISTICS          // 'statistics'
CONFIG.CONCEPTS.CHEMISTRY           // 'chemistry'
CONFIG.CONCEPTS.BIOLOGY             // 'biology'

CONFIG.RESOURCE_TYPES.VIDEO         // 'video'
CONFIG.RESOURCE_TYPES.INTERACTIVE   // 'interactive'
CONFIG.RESOURCE_TYPES.PRACTICE      // 'practice'

CONFIG.NUMERICAL_PRECISION          // 0.01
CONFIG.TAKEAWAY_COUNT               // 4
```

---

## 📊 Return Value Structure

### Full Explanation Object

```javascript
{
  // Metadata
  problemId: string,
  problemTitle: string,
  concept: string,
  timestamp: Date,
  
  // 6 Core Sections
  wrongAnswerAnalysis: {
    studentAnswer,
    correctAnswer,
    mistakeType,      // One of: Calculation Error, etc
    mistakeDescription,
    whatWentWrong,    // Plain language
    impact,
    frequencyOfThisMistake,
    examples          // Array of example mistakes
  },
  
  conceptExplanation: {
    conceptName,
    explanation,      // Adapted to difficulty
    correctAnswer,
    whyCorrect,
    fundamentalPrinciple,
    keySteps,         // Array of steps
    commonConfusion   // Misconception warning
  },
  
  practiceProblem: {
    title,
    description,
    difficulty,
    hint,
    concept,
    estimatedTime,    // In minutes
    keySkill,
    instruction,
    expectedLearningOutcome
  },
  
  resources: [
    {
      type: 'video' | 'interactive' | 'practice',
      title,
      duration
    }
    // 3 total resources
  ],
  
  keyTakeaways: [    // Always 4
    "Key Lesson 1",
    "Key Lesson 2",
    "Key Lesson 3",
    "Key Lesson 4"
  ],
  
  encouragement: {
    positiveMessage,
    motivationalTip,
    nextStep,
    progressTracking
  }
}
```

---

## 🎯 Common Usage Patterns

### Pattern 1: Full Explanation in Route

```javascript
router.post('/api/explanations/generate', (req, res) => {
  try {
    const explanation = AIExplainer.generateExplanation(req.body);
    res.json({ success: true, data: explanation });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});
```

### Pattern 2: Quick Summary

```javascript
const quick = AIExplainer.getQuickExplanation(problemData);
// Use for: notifications, email, mobile quick view
```

### Pattern 3: Batch Processing

```javascript
const explanations = AIExplainer.generateBatchExplanations(
  studentMistakes.map(m => ({
    problemId: m.id,
    concept: m.concept,
    difficulty: m.difficulty,
    studentAnswer: m.answer,
    correctAnswer: m.correctAnswer
  }))
);
// Use for: bulk analysis, report generation
```

### Pattern 4: Specific Component

```javascript
// Get just the concept explanation
const concept = AIExplainer.explainCorrectConcept(
  'algebra',
  correctAnswer,
  problemType,
  'medium'
);

// Get just encouragement
const encouragement = AIExplainer.generateEncouragement('hard');

// Get just resources
const resources = AIExplainer.getRecommendedResources('geometry', 'calculation');
```

---

## 🔍 Debugging

### Check What's Returned

```javascript
const exp = AIExplainer.generateExplanation({...});

// See structure
console.log(Object.keys(exp));
// Output: [problemId, problemTitle, concept, timestamp, 
//          wrongAnswerAnalysis, conceptExplanation, practiceProblem, 
//          resources, keyTakeaways, encouragement]

// See specific section
console.table(exp.wrongAnswerAnalysis);
console.log(exp.conceptExplanation.explanation);
console.log(exp.keyTakeaways);
```

### Check Mistake Classification

```javascript
const analysis = AIExplainer.analyzeWrongAnswer(
  studentAnswer, correctAnswer, problemType, concept
);
console.log('Mistake Type:', analysis.mistakeType);
console.log('Why Wrong:', analysis.whatWentWrong);
console.log('Examples:', analysis.examples);
```

### Validate Input

```javascript
try {
  AIExplainer.generateExplanation({ concept: 'algebra' });
} catch (error) {
  console.error('Validation Error:', error.message);
  // Output: Missing required field: difficulty
}
```

---

## 🧪 Testing Examples

### Test Structure

```javascript
describe('AIExplainer', () => {
  it('should generate complete explanation', () => {
    const result = AIExplainer.generateExplanation({
      concept: 'algebra',
      difficulty: 'medium',
      studentAnswer: '5',
      correctAnswer: '3'
    });
    
    expect(result.wrongAnswerAnalysis).toBeDefined();
    expect(result.conceptExplanation).toBeDefined();
    expect(result.keyTakeaways.length).toBe(4);
  });
  
  it('should throw on missing required field', () => {
    expect(() => {
      AIExplainer.generateExplanation({ concept: 'algebra' });
    }).toThrow('Missing required field');
  });
});
```

---

## 📈 Performance

| Operation | Time | Notes |
|-----------|------|-------|
| generateExplanation() | ~100ms | Single explanation |
| generateBatchExplanations(10) | ~1s | Linear: 100ms × 10 |
| getQuickExplanation() | ~50ms | Returns subset |
| getFundamentalPrinciple() | <1ms | Direct lookup |
| getRecommendedResources() | <1ms | Direct lookup |

**Optimization:** Add Redis caching for frequently accessed concepts

---

## 🚨 Common Errors

| Error | Cause | Fix |
|-------|-------|-----|
| `Missing required field: concept` | concept not provided | Add concept to problemData |
| `Invalid difficulty level: xyz` | Typo in difficulty | Use CONFIG.DIFFICULTY_LEVELS |
| `Cannot read property 'xxx' of undefined` | Missing required field | Provide all required fields |

---

## 📚 Documentation Files

| Document | Purpose | Length |
|----------|---------|--------|
| AIExplainer.js | Source code + JSDoc | 800 lines |
| ARCHITECTURE.md | System design | 500 lines |
| CODE_STANDARDS.md | Style guide | 400 lines |
| REFACTORING_SUMMARY.md | Changes made | 300 lines |
| This File | Quick reference | 400 lines |

**Start With:** This file for quick answers, ARCHITECTURE.md for understanding

---

## 🔗 Integration Checklist

- [ ] Import AIExplainer in routes
- [ ] Handle errors with try/catch
- [ ] Validate input before calling
- [ ] Use CONFIG constants
- [ ] Log explanation for debugging
- [ ] Return proper JSON response
- [ ] Test with all difficulty levels
- [ ] Test with all concepts
- [ ] Verify response structure
- [ ] Add authentication if needed

---

## 💡 Tips

1. **Use CONFIG constants** instead of hardcoding strings
2. **Always provide required fields** or get validation errors
3. **Test with all difficulties** - explanations change by level
4. **Batch when possible** - more efficient for bulk operations
5. **Cache results** - same problem generates same explanation
6. **Check documentation** - JSDoc comments have examples

---

## 🤔 FAQ

**Q: Can I call private methods?**
A: Technically yes, but don't. They may change. Use public methods.

**Q: What if concept isn't recognized?**
A: Defaults to 'algebra' explanation. It won't crash.

**Q: How do I add a new concept?**
A: See ARCHITECTURE.md extension section. Takes ~10 minutes.

**Q: Can I modify the response?**
A: Yes, extract what you need before sending to frontend.

**Q: Is it thread-safe?**
A: Yes, all methods are stateless and can run concurrently.

**Q: What about performance at scale?**
A: Linear scaling O(n) for batch. Add caching for bottlenecks.

---

## 📞 Support

- **Questions:** Check ARCHITECTURE.md or CODE_STANDARDS.md
- **Issues:** Look at inline JSDoc comments for examples
- **Extensions:** See ARCHITECTURE.md extension points
- **Changes:** Follow patterns in CODE_STANDARDS.md

---

**Version:** 2.0 (Refactored December 2024)
**Status:** Production Ready
**Maintenance:** Actively Maintained
