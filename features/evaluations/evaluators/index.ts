export interface EvaluateOptions {
  input: any;
  expectedOutput?: any;
  actualOutput: any;
  metricConfig?: any;
}

export interface EvaluateResult {
  score: number;
  reasoning: string;
}

export interface Evaluator {
  id: string;
  name: string;
  evaluate(options: EvaluateOptions): Promise<EvaluateResult>;
}

class PlaceholderEvaluator implements Evaluator {
  constructor(public id: string, public name: string) {}

  async evaluate(options: EvaluateOptions): Promise<EvaluateResult> {
    // Simulate grading delay
    await new Promise(r => setTimeout(r, 200));
    return {
      score: Math.random(),
      reasoning: `[Simulated reasoning from ${this.name}] The output seems plausible.`
    };
  }
}

class EvaluationRegistry {
  private evaluators = new Map<string, Evaluator>();

  register(evaluator: Evaluator) {
    this.evaluators.set(evaluator.id, evaluator);
  }

  getEvaluator(id: string): Evaluator {
    const evaluator = this.evaluators.get(id);
    if (!evaluator) throw new Error(`Evaluator ${id} not found`);
    return evaluator;
  }

  getAllEvaluators(): Evaluator[] {
    return Array.from(this.evaluators.values());
  }
}

export const evaluationRegistry = new EvaluationRegistry();

// Register placeholders
evaluationRegistry.register(new PlaceholderEvaluator('exact_match', 'Exact Match Evaluator'));
evaluationRegistry.register(new PlaceholderEvaluator('llm_judge', 'LLM-as-a-Judge'));
evaluationRegistry.register(new PlaceholderEvaluator('semantic_similarity', 'Semantic Similarity Evaluator'));
