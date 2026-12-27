import { type Compatibility } from '../../core/harmony/compatibility.ts';
/** The renderer provides the boundary. Never infer ownership from a class
 * prefix, from a translated page label or from arbitrary document text. */
export declare function mountPluginParts(config: Compatibility): () => void;
