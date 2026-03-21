import type { CircuitRecord } from "../../types/circuit.js";
declare class CircuitRepository {
    get(service: string): Promise<CircuitRecord>;
    save(record: CircuitRecord): Promise<void>;
}
export { CircuitRepository };
//# sourceMappingURL=circuitRepository.d.ts.map