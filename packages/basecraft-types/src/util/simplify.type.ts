export type Simplify<Object extends object> = {
  [Key in keyof Object]: Object[Key];
};
