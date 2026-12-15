import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishSimulatorRelease {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    controllerDid: {
      displayName: 'ControllerDid';
      multiplicity: false;
      nullable: false;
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
    isPublished: {
      displayName: 'IsPublished';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    releaseTag: {
      displayName: 'ReleaseTag';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceRepo: {
      displayName: 'SourceRepo';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Marks a simulator release as published and registers it in the artifact catalog.
   */
  export interface Params {
    readonly controllerDid: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublished?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly releaseTag: ActionParam.PrimitiveType<'string'>;

    readonly sourceRepo: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a simulator release as published and registers it in the artifact catalog.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishSimulatorRelease.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishSimulatorRelease.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a simulator release as published and registers it in the artifact catalog.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} controllerDid
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublished]
 * @param {ActionParam.PrimitiveType<"string">} releaseTag
 * @param {ActionParam.PrimitiveType<"string">} sourceRepo
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishSimulatorRelease extends ActionDefinition<publishSimulatorRelease.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishSimulatorRelease';
    description: 'Marks a simulator release as published and registers it in the artifact catalog.';
    displayName: 'Publish Simulator Release';
    modifiedEntities: {
      SimulatorRelease: {
        created: true;
        modified: false;
      };
    };
    parameters: publishSimulatorRelease.ParamsDefinition;
    rid: 'ri.action.publish-simulator-release';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-simulator-release';

    signatures: publishSimulatorRelease.Signatures;
  };
  apiName: 'publishSimulatorRelease';
  type: 'action';
  unsanitizedApiName: 'publish-simulator-release';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishSimulatorRelease: publishSimulatorRelease = {
  apiName: 'publishSimulatorRelease',
  type: 'action',
  unsanitizedApiName: 'publish-simulator-release',
  osdkMetadata: $osdkMetadata,
};
