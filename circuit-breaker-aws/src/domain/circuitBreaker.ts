import type { CircuitRecord } from "../types/circuit.js";
const FAILURE_THRESHOLD = 3;
const RESET_TIMEOUT = 30000; // 30 sec

export function evaluateState(record: CircuitRecord): CircuitRecord {
  if (record.state === "OPEN") {
    const now = Date.now();
    if (
      record.lastFailureTime &&
      now - record.lastFailureTime > RESET_TIMEOUT
    ) {
      record.state = "HALF_OPEN";
    }
  }
  return record;
}

export function onSuccess(record: CircuitRecord): CircuitRecord {
  return {
    ...record,
    state: "CLOSED",
    failureCount: 0,
    lastFailureTime: undefined
  };
}

export function onFailure(record: CircuitRecord): CircuitRecord {
  const failures = record.failureCount + 1;

  if (failures >= FAILURE_THRESHOLD) {
    return {
      ...record,
      state: "OPEN",
      failureCount: failures,
      lastFailureTime: Date.now()
    };
  }

  return {
    ...record,
    failureCount: failures
  };
}