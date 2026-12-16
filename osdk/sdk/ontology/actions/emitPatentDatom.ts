import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace emitPatentDatom {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    datomA: {
      displayName: 'DatomA';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    datomE: {
      displayName: 'DatomE';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    datomTx: {
      displayName: 'DatomTx';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    datomV: {
      displayName: 'DatomV';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    emittedAt: {
      displayName: 'EmittedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Emits a datom record into the pharma patent graph for downstream reasoning and audit trail.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly datomA: ActionParam.PrimitiveType<'string'>;

    readonly datomE: ActionParam.PrimitiveType<'string'>;

    readonly datomTx: ActionParam.PrimitiveType<'integer'>;

    readonly datomV?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly emittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Emits a datom record into the pharma patent graph for downstream reasoning and audit trail.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: emitPatentDatom.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<emitPatentDatom.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Emits a datom record into the pharma patent graph for downstream reasoning and audit trail.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} datomA
 * @param {ActionParam.PrimitiveType<"string">} datomE
 * @param {ActionParam.PrimitiveType<"integer">} datomTx
 * @param {ActionParam.PrimitiveType<"string">} [datomV]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [emittedAt]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface emitPatentDatom extends ActionDefinition<emitPatentDatom.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'emitPatentDatom';
    description: 'Emits a datom record into the pharma patent graph for downstream reasoning and audit trail.';
    displayName: 'Emit Patent Datom';
    modifiedEntities: {
      DatomEmission: {
        created: true;
        modified: false;
      };
    };
    parameters: emitPatentDatom.ParamsDefinition;
    rid: 'ri.action.emit-patent-datom';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'emit-patent-datom';

    signatures: emitPatentDatom.Signatures;
  };
  apiName: 'emitPatentDatom';
  type: 'action';
  unsanitizedApiName: 'emit-patent-datom';
  osdkMetadata: typeof $osdkMetadata;
}

export const emitPatentDatom: emitPatentDatom = {
  apiName: 'emitPatentDatom',
  type: 'action',
  unsanitizedApiName: 'emit-patent-datom',
  osdkMetadata: $osdkMetadata,
};
