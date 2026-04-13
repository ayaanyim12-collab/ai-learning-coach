/**
 * AIExplainer Module
 * 
 * Provides intelligent, AI-powered educational explanations for incorrect answers.
 * Generates personalized feedback that includes:
 * - Why the answer was wrong (mistake type classification)
 * - Correct concept explanation with fundamental principles
 * - Similar practice problems for reinforcement
 * - Recommended learning resources
 * - Motivational encouragement
 * 
 * @module AIExplainer
 * @version 2.0
 * @author Educational AI System
 * 
 * Architecture: Static class for stateless explanation generation
 * Scalability: Handles batch processing, supports multiple academic domains
 * Performance: O(1) operations, no database dependencies
 */

/**
 * Configuration constants for the AI Explainer
 * Centralized definitions for concepts, mistake types, and learning content
 */
const CONFIG = {
  // Supported academic domains
  CONCEPTS: {
    ALGEBRA: 'algebra',
    GEOMETRY: 'geometry',
    CALCULUS: 'calculus',
    PHYSICS: 'physics',
    TRIGONOMETRY: 'trigonometry',
    STATISTICS: 'statistics',
    CHEMISTRY: 'chemistry',
    BIOLOGY: 'biology'
  },
  
  // Classification of student mistakes
  MISTAKE_TYPES: {
    CALCULATION_ERROR: 'calculation_error',
    CONCEPT_MISUNDERSTANDING: 'concept_misunderstanding',
    FORMULA_MISAPPLICATION: 'formula_misapplication',
    LOGIC_ERROR: 'logic_error',
    CARELESS_MISTAKE: 'careless_mistake'
  },
  
  // Difficulty levels for adaptive explanations
  DIFFICULTY_LEVELS: {
    EASY: 'easy',
    MEDIUM: 'medium',
    HARD: 'hard'
  },
  
  // Learning resource types
  RESOURCE_TYPES: {
    VIDEO: 'video',
    INTERACTIVE: 'interactive',
    PRACTICE: 'practice'
  },
  
  // Tolerance for numerical comparison
  NUMERICAL_PRECISION: 0.01,
  
  // Standard number of takeaways per explanation
  TAKEAWAY_COUNT: 4
};

/**
 * AIExplainer Class
 * 
 * Static utility class that generates comprehensive educational explanations.
 * All methods are stateless and can be called independently or as part of
 * the main generateExplanation workflow.
 * 
 * @class AIExplainer
 */
class AIExplainer {
  /**
   * Main entry point: Generate comprehensive explanation for incorrect answer
   * 
   * Orchestrates the entire explanation generation workflow by calling specialized
   * methods for each component (analysis, concept, resources, etc).
   * 
   * @param {Object} problemData - The problem and answer information
   * @param {string} problemData.problemId - Unique identifier for the problem
   * @param {string} problemData.problemTitle - Human-readable problem title
   * @param {string} problemData.concept - Academic concept (algebra, geometry, etc)
   * @param {string} problemData.difficulty - Problem difficulty (easy/medium/hard)
   * @param {*} problemData.studentAnswer - The student's submitted answer
   * @param {*} problemData.correctAnswer - The correct answer
   * @param {string} problemData.problemType - Type of problem (calculation, conceptual, etc)
   * 
   * @returns {Object} Comprehensive explanation object with all sections:
   *   - wrongAnswerAnalysis: Why the answer was wrong
   *   - conceptExplanation: Educational explanation of correct approach
   *   - practiceProblem: Similar problem for reinforcement
   *   - resources: Recommended learning materials
   *   - keyTakeaways: Key lessons from the problem
   *   - encouragement: Motivational message
   * 
   * @throws {Error} If required problemData fields are missing or invalid
   * 
   * @example
   * const explanation = AIExplainer.generateExplanation({
   *   problemId: '123',
   *   concept: 'algebra',
   *   difficulty: 'medium',
   *   studentAnswer: '5',
   *   correctAnswer: '3',
   *   problemType: 'calculation'
   * });
   */
  static generateExplanation(problemData) {
    // Input validation
    this._validateProblemData(problemData);
    const {
      problemId,
      problemTitle,
      concept,
      difficulty,
      studentAnswer,
      correctAnswer,
      problemType
    } = problemData;

    const explanation = {
      problemId,
      problemTitle,
      concept,
      timestamp: new Date(),
      
      // Core explanation components (executed in order)
      // Each method handles a specific aspect of the learning experience
      wrongAnswerAnalysis: this.analyzeWrongAnswer(
        studentAnswer,
        correctAnswer,
        problemType,
        concept
      ),
      
      conceptExplanation: this.explainCorrectConcept(
        concept,
        correctAnswer,
        problemType,
        difficulty
      ),
      
      practiceProblem: this.generateSimilarProblem(
        concept,
        problemType,
        difficulty
      ),
      
      resources: this.getRecommendedResources(concept, problemType),
      
      keyTakeaways: this.extractKeyLessons(concept, correctAnswer, studentAnswer),
      
      encouragement: this.generateEncouragement(difficulty)
    };

    return explanation;
  }

  /**
   * Validate required fields in problem data
   * Ensures data integrity before processing
   * 
   * @private
   * @param {Object} problemData - Data to validate
   * @throws {Error} If required fields are missing or invalid
   */
  static _validateProblemData(problemData) {
    const required = ['concept', 'difficulty', 'studentAnswer', 'correctAnswer'];
    
    for (const field of required) {
      if (!problemData[field]) {
        throw new Error(`Missing required field: ${field}`);
      }
    }
    
    // Validate difficulty level
    if (!Object.values(CONFIG.DIFFICULTY_LEVELS).includes(problemData.difficulty)) {
      throw new Error(`Invalid difficulty level: ${problemData.difficulty}`);
    }
  }

  /**
   * Analyze why the student's answer is incorrect
   * 
   * Creates a detailed analysis by:
   * 1. Identifying the type of mistake made
   * 2. Describing what went wrong in simple language
   * 3. Explaining the impact on the answer
   * 4. Providing context and examples
   * 
   * @param {*} studentAnswer - The student's submitted answer
   * @param {*} correctAnswer - The correct answer
   * @param {string} problemType - Type of problem (calculation, conceptual, etc)
   * @param {string} concept - Academic concept involved
   * 
   * @returns {Object} Analysis object containing:
   *   - studentAnswer: Original student answer
   *   - correctAnswer: The correct answer
   *   - mistakeType: Classification of the mistake
   *   - mistakeDescription: Brief description of mistake
   *   - whatWentWrong: Simple language explanation
   *   - impact: How this mistake affects the result
   *   - frequencyOfThisMistake: How common this mistake is
   *   - examples: Examples of similar mistakes
   */
  static analyzeWrongAnswer(studentAnswer, correctAnswer, problemType, concept) {
    const mistakeAnalysis = this.identifyCommonMistakes(
      studentAnswer,
      correctAnswer,
      problemType,
      concept
    );

    return {
      studentAnswer,
      correctAnswer,
      mistakeType: mistakeAnalysis.type,
      mistakeDescription: mistakeAnalysis.description,
      whatWentWrong: this.describeError(mistakeAnalysis.type, concept),
      impact: mistakeAnalysis.impact,
      frequencyOfThisMistake: mistakeAnalysis.frequency,
      examples: mistakeAnalysis.examples
    };
  }

  /**
   * Identify and classify the type of mistake made by student
   * 
   * Uses heuristic algorithms to determine which of 5 mistake categories
   * best describes the student's error. Classification informs the
   * explanation strategy and resource recommendations.
   * 
   * Mistake Categories:
   * 1. Calculation Error - Arithmetic/computation mistakes
   * 2. Concept Misunderstanding - Fundamental misunderstanding of principles
   * 3. Formula Misapplication - Wrong application of correct formula
   * 4. Logic Error - Flawed reasoning or problem-solving approach
   * 5. Careless Mistake - Execution error despite understanding
   * 
   * @param {*} studentAnswer - The student's answer
   * @param {*} correctAnswer - The correct answer
   * @param {string} problemType - Type of problem (helps classify error)
   * @param {string} concept - Academic concept involved
   * 
   * @returns {Object} Mistake classification with type, description, impact, and examples
   * 
   * @private
   * Classification algorithm:
   * - Check if answers are numerically very close → Careless Mistake
   * - Check if problem is conceptual → Concept Misunderstanding
   * - Check if formula-based → Formula Misapplication
   * - Default → Calculation Error
   */
  static identifyCommonMistakes(studentAnswer, correctAnswer, problemType, concept) {
    // Define all 5 mistake types with descriptions and examples
    const mistakeDefinitions = {
      [CONFIG.MISTAKE_TYPES.CALCULATION_ERROR]: {
        type: 'Calculation Error',
        description: 'The arithmetic computation was incorrect',
        impact: 'Even small calculation errors lead to wrong answers',
        frequency: 'Very common - affects ~45% of students',
        examples: [
          'Arithmetic mistakes in middle steps',
          'Sign errors (+/- confusion)',
          'Order of operations not followed',
          'Decimal or fraction errors'
        ]
      },
      [CONFIG.MISTAKE_TYPES.CONCEPT_MISUNDERSTANDING]: {
        type: 'Concept Misunderstanding',
        description: 'There\'s a fundamental misunderstanding of the concept',
        impact: 'This affects multiple similar problems, not just this one',
        frequency: 'Foundational issue - needs immediate review',
        examples: [
          'Misunderstanding the definition',
          'Incorrect application of a formula',
          'Wrong interpretation of the problem',
          'Confusion with similar concepts'
        ]
      },
      [CONFIG.MISTAKE_TYPES.FORMULA_MISAPPLICATION]: {
        type: 'Formula Misapplication',
        description: 'The right formula was used incorrectly',
        impact: 'This can be fixed with practice and verification',
        frequency: 'Moderate - common in complex topics',
        examples: [
          'Using the wrong values in formula',
          'Missing terms in the formula',
          'Incorrect formula for this scenario',
          'Formula variables reversed'
        ]
      },
      [CONFIG.MISTAKE_TYPES.LOGIC_ERROR]: {
        type: 'Logic Error',
        description: 'The reasoning or problem-solving approach was flawed',
        impact: 'Different approach needed - review problem-solving strategy',
        frequency: 'Common in higher-difficulty problems',
        examples: [
          'Incorrect assumption about the problem',
          'Logical steps don\'t follow correctly',
          'Missing intermediate step',
          'Wrong method for this problem type'
        ]
      },
      [CONFIG.MISTAKE_TYPES.CARELESS_MISTAKE]: {
        type: 'Careless Mistake',
        description: 'The concept might be understood but execution was careless',
        impact: 'Be more careful with checking work and verification',
        frequency: 'Very common - about 30% of wrong answers',
        examples: [
          'Copy error from previous step',
          'Misread the problem',
          'Forgot to include/exclude important detail',
          'Notation or unit error'
        ]
      }
    };

    // Classification algorithm: Determine most likely mistake type
    let mistakeType = CONFIG.MISTAKE_TYPES.CALCULATION_ERROR;
    
    // Heuristic 1: Check if answers are very close numerically
    // This suggests a small careless error rather than conceptual misunderstanding
    if (problemType !== 'multiple_choice') {
      const studentNum = parseFloat(studentAnswer);
      const correctNum = parseFloat(correctAnswer);
      
      if (!isNaN(studentNum) && !isNaN(correctNum)) {
        const difference = Math.abs(studentNum - correctNum);
        if (difference < CONFIG.NUMERICAL_PRECISION && difference > 0) {
          mistakeType = CONFIG.MISTAKE_TYPES.CARELESS_MISTAKE;
        }
      }
    }
    
    // Heuristic 2: Check if problem is conceptual or theoretical
    // Conceptual problems suggest concept misunderstanding
    if (problemType === 'conceptual_question' || concept.toLowerCase().includes('theory')) {
      mistakeType = CONFIG.MISTAKE_TYPES.CONCEPT_MISUNDERSTANDING;
    }
    
    // Heuristic 3: Check if problem is formula-based
    // Formula-based problems suggest formula misapplication
    if (problemType === 'formula_based' && mistakeType === CONFIG.MISTAKE_TYPES.CALCULATION_ERROR) {
      mistakeType = CONFIG.MISTAKE_TYPES.FORMULA_MISAPPLICATION;
    }

    return mistakeDefinitions[mistakeType] || mistakeDefinitions[CONFIG.MISTAKE_TYPES.CALCULATION_ERROR];
  }

  /**
   * Generate human-readable description of what went wrong
   * 
   * Translates the technical mistake classification into plain language
   * that students can understand. Includes reference to the concept
   * to provide additional context.
   * 
   * @param {string} mistakeType - The classified mistake type (from MISTAKE_TYPES)
   * @param {string} concept - The academic concept involved
   * 
   * @returns {string} Plain language explanation suitable for students
   * 
   * @example
   * describeError('Calculation Error', 'algebra')
   * // Returns: "You made an arithmetic error in your algebra calculation..."
   */
  static describeError(mistakeType, concept) {
    const errorDescriptions = {
      'Calculation Error': `You made an arithmetic error in your ${concept} calculation. Even small math mistakes lead to wrong answers. Double-check each calculation step.`,
      'Concept Misunderstanding': `You may have misunderstood a core concept in ${concept}. This is important because it affects many similar problems. Let's review the fundamentals.`,
      'Formula Misapplication': `The formula you used was either incorrect for this problem or applied incorrectly. Make sure you're using the right formula for this type of ${concept} problem.`,
      'Logic Error': `Your problem-solving approach had a logical flaw. The steps don't connect correctly. A different strategy might work better for this problem.`,
      'Careless Mistake': `This looks like a simple execution error rather than a concept issue. Be more careful when working through similar problems in the future.`
    };

    return errorDescriptions[mistakeType] || errorDescriptions['Calculation Error'];
  }

  /**
   * Generate difficulty-aware educational explanation of correct concept
   * 
   * Provides comprehensive explanation adapted to student's level:
   * - Easy problems: Simple language, basic principles
   * - Hard problems: Advanced concepts, technical terminology
   * 
   * Includes:
   * - Plain language explanation of the concept
   * - Fundamental principle underlying the concept
   * - Step-by-step correct approach
   * - Common misconceptions to avoid
   * - Why the correct answer satisfies the criteria
   * 
   * @param {string} concept - The academic concept to explain
   * @param {*} correctAnswer - The correct answer (for context)
   * @param {string} problemType - Type of problem (helps tailor explanation)
   * @param {string} difficulty - Difficulty level (easy/medium/hard)
   * 
   * @returns {Object} Educational explanation containing:
   *   - conceptName: Name of the concept
   *   - explanation: Difficulty-adapted explanation
   *   - correctAnswer: The correct answer
   *   - whyCorrect: Why the answer is correct
   *   - fundamentalPrinciple: Core principle of the concept
   *   - keySteps: Step-by-step approach
   *   - commonConfusion: Common mistakes to avoid
   */
  static explainCorrectConcept(concept, correctAnswer, problemType, difficulty) {
    const conceptContent = this._getConceptContent(concept);
    
    // Select explanation complexity based on difficulty
    const explanationLevel = (difficulty === CONFIG.DIFFICULTY_LEVELS.EASY) 
      ? 'simple' 
      : 'advance';

    return {
      conceptName: concept,
      explanation: conceptContent[explanationLevel],
      correctAnswer,
      whyCorrect: `The answer is ${correctAnswer} because it satisfies all the conditions and follows the rules of ${concept}.`,
      fundamentalPrinciple: this.getFundamentalPrinciple(concept),
      keySteps: conceptContent.keySteps,
      commonConfusion: this.getCommonConfusion(concept)
    };
  }

  /**
   * Get concept content (explanation, principles, steps)
   * 
   * Centralizes all concept-specific educational content to allow
   * easy updates and maintenance of curriculum.
   * 
   * @private
   * @param {string} concept - The concept to retrieve content for
   * @returns {Object} Content object with simple/advance explanations and key steps
   */
  static _getConceptContent(concept) {
    const conceptLibrary = {
      'algebra': {
        simple: 'Algebra is about finding unknown values by manipulating equations. Use the same operation on both sides to keep the equation balanced.',
        advance: 'Advanced algebra involves understanding functions, relationships, and transformations between variables with precise mathematical reasoning.',
        keySteps: [
          '1. Identify what you\'re solving for',
          '2. Perform the same operation on both sides',
          '3. Simplify until the variable is alone',
          '4. Check your answer by substituting back'
        ]
      },
      'geometry': {
        simple: 'Geometry is about shapes, angles, and space. Remember that angles in a triangle sum to 180° and angles on a line sum to 180°.',
        advance: 'Geometric properties involve congruence, similarity, and transformations with precise angular and spatial relationships.',
        keySteps: [
          '1. Identify all known angles and sides',
          '2. Recall relevant geometric theorems',
          '3. Set up equations using these properties',
          '4. Solve systematically'
        ]
      },
      'calculus': {
        simple: 'Calculus helps us understand change and motion. Derivatives show how fast something is changing, and integrals show total accumulation.',
        advance: 'Calculus involves limits, continuity, and optimization problems requiring precise mathematical reasoning and chain rule applications.',
        keySteps: [
          '1. Understand whether you\'re finding rate of change or accumulation',
          '2. Apply the appropriate derivative or integral rule',
          '3. Simplify the expression',
          '4. Verify using alternative methods if possible'
        ]
      },
      'physics': {
        simple: 'Physics follows basic laws of motion and energy. Forces cause acceleration, and energy is conserved in systems.',
        advance: 'Advanced physics requires understanding vectors, fields, and complex force interactions with mathematical precision.',
        keySteps: [
          '1. Draw a diagram with all forces',
          '2. Apply Newton\'s laws correctly',
          '3. Consider conservation laws if applicable',
          '4. Solve the resulting equations'
        ]
      },
      'trigonometry': {
        simple: 'Trigonometry relates angles to sides in triangles using ratios: sine, cosine, and tangent.',
        advance: 'Trigonometric functions extend beyond triangles to periodic functions and complex applications.',
        keySteps: [
          '1. Identify which trigonometric ratio to use',
          '2. Check angle units (degrees vs radians)',
          '3. Apply the ratio correctly',
          '4. Verify the answer in context'
        ]
      },
      'statistics': {
        simple: 'Statistics helps us understand patterns and trends in data using probability and distributions.',
        advance: 'Statistical analysis involves hypothesis testing, confidence intervals, and regression modeling.',
        keySteps: [
          '1. Identify the appropriate statistical method',
          '2. Check data conditions and assumptions',
          '3. Calculate statistical measures',
          '4. Interpret results in context'
        ]
      },
      'chemistry': {
        simple: 'Chemistry follows the law of conservation of mass. When substances react, atoms rearrange but aren\'t created or destroyed.',
        advance: 'Chemical reactions involve stoichiometry, thermodynamics, and quantum principles.',
        keySteps: [
          '1. Write the unbalanced equation',
          '2. Count atoms of each element',
          '3. Use coefficients to balance atoms',
          '4. Verify all atoms are balanced'
        ]
      },
      'biology': {
        simple: 'Biology studies living systems based on principles of growth, reproduction, and evolution.',
        advance: 'Modern biology involves molecular genetics, ecology, and evolutionary theory.',
        keySteps: [
          '1. Analyze the biological system',
          '2. Apply relevant biological principles',
          '3. Consider all relevant factors',
          '4. Evaluate the biological implications'
        ]
      }
    };

    // Find matching concept (case-insensitive partial match)
    const conceptKey = Object.keys(conceptLibrary).find(
      key => concept.toLowerCase().includes(key)
    ) || 'algebra';
    
    return conceptLibrary[conceptKey] || conceptLibrary['algebra'];
  }

  /**
   * Retrieve the fundamental principle underlying a concept
   * 
   * Core principles are the foundation of understanding. By making these
   * explicit, we help students understand not just HOW to solve problems
   * but WHY the approach works.
   * 
   * @param {string} concept - The concept to retrieve the principle for
   * @returns {string} Fundamental principle as plain language statement
   * 
   * @example
   * getFundamentalPrinciple('algebra')
   * // "Whatever you do to one side of an equation, do to the other side"
   */
  static getFundamentalPrinciple(concept) {
    const principleLibrary = {
      'algebra': 'Whatever you do to one side of an equation, do to the other side',
      'geometry': 'Angles and sides in geometric figures follow specific mathematical relationships',
      'calculus': 'Derivatives show instantaneous rate of change; integrals show total accumulation',
      'physics': 'Forces cause changes in motion according to Newton\'s laws; energy is conserved',
      'trigonometry': 'Trigonometric ratios relate angles to sides in triangles',
      'statistics': 'Probability and distribution help us understand patterns in data',
      'chemistry': 'Chemical reactions follow the law of conservation of mass and balance equations',
      'biology': 'Living systems follow biological principles of growth, reproduction, and evolution'
    };

    // Find matching concept (case-insensitive partial match)
    const conceptKey = Object.keys(principleLibrary).find(
      key => concept.toLowerCase().includes(key)
    ) || 'algebra';
    
    return principleLibrary[conceptKey] || principleLibrary['algebra'];
  }

  /**
   * Identify and explain common misconceptions for a concept
   * 
   * Addressing common misconceptions directly helps prevent future errors
   * and reinforces correct understanding. This is a key educational strategy.
   * 
   * @param {string} concept - The concept to retrieve misconceptions for
   * @returns {string} Description of a common misconception to avoid
   * 
   * @example
   * getCommonConfusion('algebra')
   * // "Students often forget to apply operations to BOTH sides of the equation"
   */
  static getCommonConfusion(concept) {
    const confusionLibrary = {
      'algebra': 'Students often forget to apply operations to BOTH sides of the equation',
      'geometry': 'Common mistake: confusing angle relationships (alternate vs corresponding angles)',
      'calculus': 'Often confused: taking derivative vs taking integral - they\'re opposite operations',
      'physics': 'Common error: forgetting that velocity and acceleration are vectors, not just numbers',
      'trigonometry': 'Confusing sine vs cosine, or forgetting to convert between degrees and radians',
      'statistics': 'Misinterpreting correlation - correlation doesn\'t imply causation',
      'chemistry': 'Unbalanced equations - forget to use coefficients to balance atoms',
      'biology': 'Confusing mitosis and meiosis - they serve different purposes'
    };

    // Find matching concept (case-insensitive partial match)
    const conceptKey = Object.keys(confusionLibrary).find(
      key => concept.toLowerCase().includes(key)
    ) || 'algebra';
    
    return confusionLibrary[conceptKey] || confusionLibrary['algebra'];
  }

  /**
   * Generate a similar practice problem for reinforcement learning
   * 
   * Practice is essential for learning. Similar problems help students:
   * 1. Reinforce newly understood concepts
   * 2. Build confidence through success
   * 3. Develop problem-solving flexibility
   * 4. Prepare for exam variations
   * 
   * Problem selection is randomized to provide variety while maintaining
   * concept relevance and difficulty appropriateness.
   * 
   * @param {string} concept - Academic concept for the practice problem
   * @param {string} problemType - Type of problem
   * @param {string} difficulty - Difficulty level (impacts estimated time)
   * 
   * @returns {Object} Similar problem including:
   *   - title: Problem title
   *   - description: Problem statement
   *   - hint: Helpful hint for solving
   *   - difficulty: Difficulty level
   *   - keySkill: Primary skill being practiced
   *   - concept: The concept involved
   *   - estimatedTime: Time estimate in minutes
   *   - expectedLearningOutcome: What student should understand after solving
   */
  static generateSimilarProblem(concept, problemType, difficulty) {
    const problemLibrary = this._getProblemLibrary();
    const conceptKey = Object.keys(problemLibrary).find(
      key => concept.toLowerCase().includes(key)
    ) || 'algebra';
    
    const conceptProblems = problemLibrary[conceptKey] || problemLibrary['algebra'];
    
    // Randomly select a similar problem for variety
    const selectedProblem = conceptProblems[
      Math.floor(Math.random() * conceptProblems.length)
    ];

    // Estimate time based on difficulty
    const timeEstimates = {
      'easy': 5,
      'medium': 10,
      'hard': 15
    };

    return {
      ...selectedProblem,
      concept,
      estimatedTime: timeEstimates[difficulty] || timeEstimates['medium'],
      instruction: 'Try this similar problem to reinforce your understanding!',
      expectedLearningOutcome: `After solving this, you should understand how to apply ${concept} principles correctly`
    };
  }

  /**
   * Retrieve library of practice problems organized by concept
   * 
   * Centralizes problem definitions for easy maintenance and updates.
   * Each concept has 2-3 problems of varying difficulty.
   * 
   * @private
   * @returns {Object} Problem library organized by concept
   */
  static _getProblemLibrary() {
    return {
      'algebra': [
        {
          title: 'Solving Linear Equations',
          description: 'Solve for x: 2x + 5 = 13',
          hint: 'Subtract 5 from both sides first, then divide by 2',
          difficulty: 'easy',
          keySkill: 'Basic equation solving'
        },
        {
          title: 'Solving with Variables on Both Sides',
          description: 'Solve for x: 3x - 7 = x + 5',
          hint: 'Get all x terms on one side and constants on the other',
          difficulty: 'medium',
          keySkill: 'Equation manipulation'
        },
        {
          title: 'Solving Word Problems',
          description: 'If 3 times a number minus 2 equals 10, what is the number?',
          hint: 'Set up an equation first, then solve',
          difficulty: 'medium',
          keySkill: 'Translating words to equations'
        }
      ],
      'geometry': [
        {
          title: 'Triangle Angle Sum',
          description: 'In a triangle, if two angles are 45° and 60°, what is the third angle?',
          hint: 'Remember: all angles in a triangle sum to 180°',
          difficulty: 'easy',
          keySkill: 'Angle relationships'
        },
        {
          title: 'Similar Triangles',
          description: 'If two triangles are similar with a scale factor of 2:3, and the smaller has area 12, what is the larger area?',
          hint: 'Area scales by the square of the linear scale factor',
          difficulty: 'hard',
          keySkill: 'Scale and similarity'
        }
      ],
      'calculus': [
        {
          title: 'Simple Derivative',
          description: 'Find the derivative of f(x) = 3x² + 2x',
          hint: 'Use power rule: d/dx(x ⁿ) = n·x^(n-1)',
          difficulty: 'medium',
          keySkill: 'Power rule application'
        }
      ],
      'physics': [
        {
          title: 'Basic Force Problem',
          description: 'A 5 kg object experiences a 20 N force. What is its acceleration?',
          hint: 'Use F = ma, so a = F/m',
          difficulty: 'easy',
          keySkill: 'Newton\'s Second Law'
        }
      ],
      'trigonometry': [
        {
          title: 'Finding Sides with Trigonometry',
          description: 'In a right triangle with angle 35° and hypotenuse 10, find the opposite side',
          hint: 'Use sin(θ) = opposite/hypotenuse',
          difficulty: 'medium',
          keySkill: 'Sine ratio'
        }
      ],
      'statistics': [
        {
          title: 'Calculating Mean',
          description: 'Find the mean of: 5, 8, 12, 9, 6',
          hint: 'Add all values and divide by the count',
          difficulty: 'easy',
          keySkill: 'Descriptive statistics'
        }
      ],
      'chemistry': [
        {
          title: 'Balancing Equations',
          description: 'Balance: C + O₂ → CO₂',
          hint: 'Carbon needs 2 oxygen atoms, so use coefficients appropriately',
          difficulty: 'easy',
          keySkill: 'Equation balancing'
        }
      ],
      'biology': [
        {
          title: 'Cell Division Types',
          description: 'Explain why mitosis is important for growth but meiosis is important for reproduction',
          hint: 'Consider the number of chromosomes in each process',
          difficulty: 'medium',
          keySkill: 'Cell biology understanding'
        }
      ]
    };
  }

  /**
   * Retrieve recommended learning resources for a concept
   * 
   * Provides curated learning resources in multiple formats:
   * - Videos for visual learners and conceptual understanding
   * - Interactive tools for hands-on practice and exploration
   * - Problem sets for deliberate practice and skill building
   * 
   * Promotes multimodal learning by offering diverse resource types.
   * 
   * @param {string} concept - Academic concept to get resources for
   * @param {string} problemType - Type of problem (may affect resource selection)
   * 
   * @returns {Array<Object>} Array of resource objects with:
   *   - type: Resource type (video, interactive, practice)
   *   - title: Resource title
   *   - duration: Time estimate or page count
   */
  static getRecommendedResources(concept, problemType) {
    const resourceLibrary = {
      'algebra': [
        { type: CONFIG.RESOURCE_TYPES.VIDEO, title: 'Khan Academy: Solving Equations', duration: '8 min' },
        { type: CONFIG.RESOURCE_TYPES.INTERACTIVE, title: 'Equation Balance Game', duration: '10 min' },
        { type: CONFIG.RESOURCE_TYPES.PRACTICE, title: 'Equation Worksheets (Level 1-2)', duration: '5 pages' }
      ],
      'geometry': [
        { type: CONFIG.RESOURCE_TYPES.VIDEO, title: 'Angle Relationships Explained', duration: '12 min' },
        { type: CONFIG.RESOURCE_TYPES.INTERACTIVE, title: 'Geometric Theorem Explorer', duration: '15 min' },
        { type: CONFIG.RESOURCE_TYPES.PRACTICE, title: 'Angle Problems Collection', duration: '8 pages' }
      ],
      'calculus': [
        { type: CONFIG.RESOURCE_TYPES.VIDEO, title: 'Understanding Derivatives', duration: '15 min' },
        { type: CONFIG.RESOURCE_TYPES.INTERACTIVE, title: 'Derivative Visualizer', duration: '20 min' },
        { type: CONFIG.RESOURCE_TYPES.PRACTICE, title: 'Derivative Rule Problems', duration: '10 pages' }
      ],
      'physics': [
        { type: CONFIG.RESOURCE_TYPES.VIDEO, title: 'Newton\'s Laws Explained', duration: '10 min' },
        { type: CONFIG.RESOURCE_TYPES.INTERACTIVE, title: 'Force Simulator', duration: '15 min' },
        { type: CONFIG.RESOURCE_TYPES.PRACTICE, title: 'Force and Motion Problems', duration: '6 pages' }
      ],
      'trigonometry': [
        { type: CONFIG.RESOURCE_TYPES.VIDEO, title: 'Trigonometric Ratios', duration: '12 min' },
        { type: CONFIG.RESOURCE_TYPES.INTERACTIVE, title: 'Sine/Cosine Explorer', duration: '15 min' },
        { type: CONFIG.RESOURCE_TYPES.PRACTICE, title: 'Trigonometry Examples', duration: '8 pages' }
      ],
      'statistics': [
        { type: CONFIG.RESOURCE_TYPES.VIDEO, title: 'Statistical Distributions', duration: '14 min' },
        { type: CONFIG.RESOURCE_TYPES.INTERACTIVE, title: 'Data Visualization Tool', duration: '20 min' },
        { type: CONFIG.RESOURCE_TYPES.PRACTICE, title: 'Statistics Problems', duration: '12 pages' }
      ],
      'chemistry': [
        { type: CONFIG.RESOURCE_TYPES.VIDEO, title: 'Chemical Reactions Overview', duration: '11 min' },
        { type: CONFIG.RESOURCE_TYPES.INTERACTIVE, title: 'Reaction Simulator', duration: '18 min' },
        { type: CONFIG.RESOURCE_TYPES.PRACTICE, title: 'Chemistry Equations', duration: '10 pages' }
      ],
      'biology': [
        { type: CONFIG.RESOURCE_TYPES.VIDEO, title: 'Cell Division Explained', duration: '13 min' },
        { type: CONFIG.RESOURCE_TYPES.INTERACTIVE, title: 'Cell Process Simulator', duration: '20 min' },
        { type: CONFIG.RESOURCE_TYPES.PRACTICE, title: 'Biology Concepts', duration: '9 pages' }
      ]
    };

    // Find matching concept (case-insensitive partial match)
    const conceptKey = Object.keys(resourceLibrary).find(
      key => concept.toLowerCase().includes(key)
    ) || 'algebra';
    
    return resourceLibrary[conceptKey] || resourceLibrary['algebra'];
  }

  /**
   * Extract key lessons from the problem
   */
  static extractKeyLessons(concept, correctAnswer, studentAnswer) {
    return [
      `Key Lesson 1: Understanding ${concept} requires careful attention to definitions and rules`,
      `Key Lesson 2: Always verify your answer by working backwards from the answer to the original problem`,
      `Key Lesson 3: Practice similar problems to strengthen your understanding`,
      `Key Lesson 4: When unsure, review the fundamental principles rather than memorizing steps`
    ];
  }

  /**
   * Generate encouraging message based on difficulty
   */
  static generateEncouragement(difficulty) {
    const encouragements = {
      'easy': {
        message: 'Don\'t worry! This is a common mistake on easier problems. Master the basics first, and harder problems will become easier.',
        tip: 'Review the fundamental concepts covered in this problem.'
      },
      'medium': {
        message: 'This is a tricky problem! Many students struggle with this level. Your effort to learn is what matters.',
        tip: 'Break down complex problems into simpler steps.'
      },
      'hard': {
        message: 'Excellent! You\'re working on challenging material. Mistakes here help you learn advanced concepts.',
        tip: 'Don\'t rush - take time to understand each step deeply.'
      }
    };

    const level = encouragements[difficulty] || encouragements['medium'];
    return {
      positiveMessage: level.message,
      motivationalTip: level.tip,
      nextStep: 'Try the similar practice problem, then review this problem again.',
      progressTracking: 'Keep track of your improvements - they add up over time!'
    };
  }

  /**
   * Generate explanation batch for multiple problems
   */
  static generateBatchExplanations(problemsData) {
    return problemsData.map(problem => this.generateExplanation(problem));
  }

  /**
   * Get quick explanation (summary version)
   */
  static getQuickExplanation(problemData) {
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
}

module.exports = AIExplainer;
