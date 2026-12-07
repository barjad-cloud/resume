/**
 * @file index.d.ts
 * @path docs/01_sistema/01_ontologia/06_artefactos_gen/05_estilos/index.d.ts
 * @module @bss/foundation/estilos/types
 * @project BARJA SOFTWARE STUDIO™ — BSS-Foundation
 * @category Tokens / DTCG / Tipos TypeScript
 * @author Barja Software Studio / DesarrolladorDB
 * @version v.2.0.0
 * @date 2026-11-11
 * @description Definiciones TypeScript para tokens DTCG compilados (Autogenerado)
 */

export interface BssToken {
  path: string;
  value: string | number;
  type: string;
  description: string;
}

export declare const BSS_DTCG_TOKENS: Record<string, unknown>;
export declare const C_TOKENS_DTCG: Record<string, unknown>;
export declare const BSS_FLAT_TOKENS: BssToken[];
export default BSS_DTCG_TOKENS;
