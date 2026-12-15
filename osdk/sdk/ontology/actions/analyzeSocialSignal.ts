import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace analyzeSocialSignal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    engagementCount: {
      displayName: 'EngagementCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    machineState: {
      displayName: 'MachineState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    platform: {
      displayName: 'Platform';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    postedAt: {
      displayName: 'PostedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    postId: {
      displayName: 'PostId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sentimentScore: {
      displayName: 'SentimentScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Runs the analyze method on a social signal to compute sentiment, engagement metrics, and update the state machine transition.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly engagementCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly machineState?: ActionParam.PrimitiveType<'string'> | null;

    readonly platform: ActionParam.PrimitiveType<'string'>;

    readonly postedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly postId: ActionParam.PrimitiveType<'string'>;

    readonly sentimentScore: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs the analyze method on a social signal to compute sentiment, engagement metrics, and update the state machine transition.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: analyzeSocialSignal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<analyzeSocialSignal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs the analyze method on a social signal to compute sentiment, engagement metrics, and update the state machine transition.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} [engagementCount]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [machineState]
 * @param {ActionParam.PrimitiveType<"string">} platform
 * @param {ActionParam.PrimitiveType<"timestamp">} [postedAt]
 * @param {ActionParam.PrimitiveType<"string">} postId
 * @param {ActionParam.PrimitiveType<"double">} sentimentScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface analyzeSocialSignal extends ActionDefinition<analyzeSocialSignal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'analyzeSocialSignal';
    description: 'Runs the analyze method on a social signal to compute sentiment, engagement metrics, and update the state machine transition.';
    displayName: 'Analyze Social Signal';
    modifiedEntities: {
      SocialSignal: {
        created: true;
        modified: false;
      };
    };
    parameters: analyzeSocialSignal.ParamsDefinition;
    rid: 'ri.action.analyze-social-signal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'analyze-social-signal';

    signatures: analyzeSocialSignal.Signatures;
  };
  apiName: 'analyzeSocialSignal';
  type: 'action';
  unsanitizedApiName: 'analyze-social-signal';
  osdkMetadata: typeof $osdkMetadata;
}

export const analyzeSocialSignal: analyzeSocialSignal = {
  apiName: 'analyzeSocialSignal',
  type: 'action',
  unsanitizedApiName: 'analyze-social-signal',
  osdkMetadata: $osdkMetadata,
};
