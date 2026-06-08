export interface IAgent<TInput, TOutput> {
  readonly name: string;
  execute(input: TInput): Promise<TOutput>;
}

export function createMockAgent<TInput, TOutput>(
  name: string,
  delayMs: number,
  resultFactory: (input: TInput) => TOutput,
): IAgent<TInput, TOutput> {
  return {
    name,
    async execute(input: TInput): Promise<TOutput> {
      await new Promise((r) => setTimeout(r, delayMs));
      return resultFactory(input);
    },
  };
}
