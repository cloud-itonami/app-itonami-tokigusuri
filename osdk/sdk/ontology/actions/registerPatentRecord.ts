import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerPatentRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assigneeName: {
      displayName: 'AssigneeName';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    claimCount: {
      displayName: 'ClaimCount';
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
    filingDate: {
      displayName: 'FilingDate';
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
    grantDate: {
      displayName: 'GrantDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isGranted: {
      displayName: 'IsGranted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    patentId: {
      displayName: 'PatentId';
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
   * Registers a new pharmaceutical patent record into the ontology, establishing its initial state and linking it to relevant drug compounds.
   */
  export interface Params {
    readonly assigneeName?: ActionParam.PrimitiveType<'string'> | null;

    readonly claimCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filingDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grantDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly isGranted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly patentId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new pharmaceutical patent record into the ontology, establishing its initial state and linking it to relevant drug compounds.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerPatentRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerPatentRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new pharmaceutical patent record into the ontology, establishing its initial state and linking it to relevant drug compounds.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [assigneeName]
 * @param {ActionParam.PrimitiveType<"integer">} [claimCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} filingDate
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} grantDate
 * @param {ActionParam.PrimitiveType<"boolean">} [isGranted]
 * @param {ActionParam.PrimitiveType<"string">} patentId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerPatentRecord extends ActionDefinition<registerPatentRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerPatentRecord';
    description: 'Registers a new pharmaceutical patent record into the ontology, establishing its initial state and linking it to relevant drug compounds.';
    displayName: 'Register Patent Record';
    modifiedEntities: {
      PatentRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerPatentRecord.ParamsDefinition;
    rid: 'ri.action.register-patent-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-patent-record';

    signatures: registerPatentRecord.Signatures;
  };
  apiName: 'registerPatentRecord';
  type: 'action';
  unsanitizedApiName: 'register-patent-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerPatentRecord: registerPatentRecord = {
  apiName: 'registerPatentRecord',
  type: 'action',
  unsanitizedApiName: 'register-patent-record',
  osdkMetadata: $osdkMetadata,
};
