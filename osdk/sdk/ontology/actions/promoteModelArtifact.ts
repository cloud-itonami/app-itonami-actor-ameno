import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteModelArtifact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    contextWindowTokens: {
      displayName: 'ContextWindowTokens';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    modelDigest: {
      displayName: 'ModelDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    parameterCount: {
      displayName: 'ParameterCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    quantizationFormat: {
      displayName: 'QuantizationFormat';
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
   * Promotes a model artifact to active status, making it available for actor inference.
   */
  export interface Params {
    readonly contextWindowTokens?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly modelDigest: ActionParam.PrimitiveType<'string'>;

    readonly parameterCount: ActionParam.PrimitiveType<'integer'>;

    readonly quantizationFormat: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Promotes a model artifact to active status, making it available for actor inference.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteModelArtifact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteModelArtifact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Promotes a model artifact to active status, making it available for actor inference.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [contextWindowTokens]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} modelDigest
 * @param {ActionParam.PrimitiveType<"integer">} parameterCount
 * @param {ActionParam.PrimitiveType<"string">} quantizationFormat
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface promoteModelArtifact extends ActionDefinition<promoteModelArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteModelArtifact';
    description: 'Promotes a model artifact to active status, making it available for actor inference.';
    displayName: 'Promote Model Artifact';
    modifiedEntities: {
      KotobaModelArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteModelArtifact.ParamsDefinition;
    rid: 'ri.action.promote-model-artifact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-model-artifact';

    signatures: promoteModelArtifact.Signatures;
  };
  apiName: 'promoteModelArtifact';
  type: 'action';
  unsanitizedApiName: 'promote-model-artifact';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteModelArtifact: promoteModelArtifact = {
  apiName: 'promoteModelArtifact',
  type: 'action',
  unsanitizedApiName: 'promote-model-artifact',
  osdkMetadata: $osdkMetadata,
};
