import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace renewExecutionLease {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capabilityScope: {
      displayName: 'CapabilityScope';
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
    expiresAt: {
      displayName: 'ExpiresAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    grantedToActorId: {
      displayName: 'GrantedToActorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isRenewable: {
      displayName: 'IsRenewable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Renews an expiring execution lease, extending the actor's bounded execution window.
   */
  export interface Params {
    readonly capabilityScope?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiresAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grantedToActorId: ActionParam.PrimitiveType<'string'>;

    readonly isRenewable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Renews an expiring execution lease, extending the actor's bounded execution window.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: renewExecutionLease.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<renewExecutionLease.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Renews an expiring execution lease, extending the actor's bounded execution window.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [capabilityScope]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} expiresAt
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} grantedToActorId
 * @param {ActionParam.PrimitiveType<"boolean">} [isRenewable]
 * @param {ActionParam.PrimitiveType<"timestamp">} issuedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface renewExecutionLease extends ActionDefinition<renewExecutionLease.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'renewExecutionLease';
    description: "Renews an expiring execution lease, extending the actor's bounded execution window.";
    displayName: 'Renew Execution Lease';
    modifiedEntities: {
      ExecutionLease: {
        created: true;
        modified: false;
      };
    };
    parameters: renewExecutionLease.ParamsDefinition;
    rid: 'ri.action.renew-execution-lease';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'renew-execution-lease';

    signatures: renewExecutionLease.Signatures;
  };
  apiName: 'renewExecutionLease';
  type: 'action';
  unsanitizedApiName: 'renew-execution-lease';
  osdkMetadata: typeof $osdkMetadata;
}

export const renewExecutionLease: renewExecutionLease = {
  apiName: 'renewExecutionLease',
  type: 'action',
  unsanitizedApiName: 'renew-execution-lease',
  osdkMetadata: $osdkMetadata,
};
