export type IsUnion<
  CandidateType,
  WholeType = CandidateType,
> = CandidateType extends unknown
  ? [WholeType] extends [CandidateType]
    ? false
    : true
  : never;
