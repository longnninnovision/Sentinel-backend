export interface CommandBase<TCommand, TResult = any> {
  execute(dto: TCommand): Promise<TResult> | TResult;
}
