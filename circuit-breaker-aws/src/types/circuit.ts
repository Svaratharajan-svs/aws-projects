export type CircuitState = "CLOSED" | "OPEN" | "HALF_OPEN";

export interface CircuitRecord {
  service: string;
  state: CircuitState;
  failureCount: number;
  lastFailureTime?: number | undefined;
}