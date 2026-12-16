import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateWasmArtifact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactDigest: {
      displayName: 'ArtifactDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    artifactSizeBytes: {
      displayName: 'ArtifactSizeBytes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    buildTimestamp: {
      displayName: 'BuildTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceCommitHash: {
      displayName: 'SourceCommitHash';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    validationPassed: {
      displayName: 'ValidationPassed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
  };

  /**
   * Runs WebAssembly.validate against the artifact binary and records the pass/fail result along with a validation digest.
   */
  export interface Params {
    readonly artifactDigest: ActionParam.PrimitiveType<'string'>;

    readonly artifactSizeBytes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly buildTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceCommitHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly validationPassed: ActionParam.PrimitiveType<'boolean'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs WebAssembly.validate against the artifact binary and records the pass/fail result along with a validation digest.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateWasmArtifact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateWasmArtifact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs WebAssembly.validate against the artifact binary and records the pass/fail result along with a validation digest.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} artifactDigest
 * @param {ActionParam.PrimitiveType<"integer">} [artifactSizeBytes]
 * @param {ActionParam.PrimitiveType<"timestamp">} buildTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [sourceCommitHash]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} validationPassed
 */
export interface validateWasmArtifact extends ActionDefinition<validateWasmArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateWasmArtifact';
    description: 'Runs WebAssembly.validate against the artifact binary and records the pass/fail result along with a validation digest.';
    displayName: 'Validate WASM Artifact';
    modifiedEntities: {
      WasmArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: validateWasmArtifact.ParamsDefinition;
    rid: 'ri.action.validate-wasm-artifact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-wasm-artifact';

    signatures: validateWasmArtifact.Signatures;
  };
  apiName: 'validateWasmArtifact';
  type: 'action';
  unsanitizedApiName: 'validate-wasm-artifact';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateWasmArtifact: validateWasmArtifact = {
  apiName: 'validateWasmArtifact',
  type: 'action',
  unsanitizedApiName: 'validate-wasm-artifact',
  osdkMetadata: $osdkMetadata,
};
