import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace classifyCompoundMesh {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    descriptorName: {
      displayName: 'DescriptorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isPrimary: {
      displayName: 'IsPrimary';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    meshId: {
      displayName: 'MeshId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scopeNote: {
      displayName: 'ScopeNote';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    treeDepth: {
      displayName: 'TreeDepth';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Assigns or updates a MeSH classification for a drug compound using the mesh method, ensuring proper hierarchical categorization.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly descriptorName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPrimary?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly meshId: ActionParam.PrimitiveType<'string'>;

    readonly scopeNote?: ActionParam.PrimitiveType<'string'> | null;

    readonly treeDepth: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns or updates a MeSH classification for a drug compound using the mesh method, ensuring proper hierarchical categorization.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: classifyCompoundMesh.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<classifyCompoundMesh.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns or updates a MeSH classification for a drug compound using the mesh method, ensuring proper hierarchical categorization.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} descriptorName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPrimary]
 * @param {ActionParam.PrimitiveType<"string">} meshId
 * @param {ActionParam.PrimitiveType<"string">} [scopeNote]
 * @param {ActionParam.PrimitiveType<"integer">} treeDepth
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface classifyCompoundMesh extends ActionDefinition<classifyCompoundMesh.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'classifyCompoundMesh';
    description: 'Assigns or updates a MeSH classification for a drug compound using the mesh method, ensuring proper hierarchical categorization.';
    displayName: 'Classify Compound MeSH';
    modifiedEntities: {
      MeshClassification: {
        created: true;
        modified: false;
      };
    };
    parameters: classifyCompoundMesh.ParamsDefinition;
    rid: 'ri.action.classify-compound-mesh';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'classify-compound-mesh';

    signatures: classifyCompoundMesh.Signatures;
  };
  apiName: 'classifyCompoundMesh';
  type: 'action';
  unsanitizedApiName: 'classify-compound-mesh';
  osdkMetadata: typeof $osdkMetadata;
}

export const classifyCompoundMesh: classifyCompoundMesh = {
  apiName: 'classifyCompoundMesh',
  type: 'action',
  unsanitizedApiName: 'classify-compound-mesh',
  osdkMetadata: $osdkMetadata,
};
