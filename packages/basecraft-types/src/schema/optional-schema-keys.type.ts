export type OptionalSchemaKeys<Object> = {
  [Key in keyof Object]-?: undefined extends Object[Key] ? Key : never;
}[keyof Object];
