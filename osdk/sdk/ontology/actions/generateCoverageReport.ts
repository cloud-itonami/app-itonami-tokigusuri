import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateCoverageReport {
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
    isComplete: {
      displayName: 'IsComplete';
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
    overallCoverage: {
      displayName: 'OverallCoverage';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    reportDate: {
      displayName: 'ReportDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    signalCorrelation: {
      displayName: 'SignalCorrelation';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    totalCompounds: {
      displayName: 'TotalCompounds';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    totalPatents: {
      displayName: 'TotalPatents';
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
   * Aggregates patent-to-MeSH coverage and social signal correlation into a comprehensive report.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly overallCoverage?: ActionParam.PrimitiveType<'double'> | null;

    readonly reportDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly signalCorrelation?: ActionParam.PrimitiveType<'double'> | null;

    readonly totalCompounds: ActionParam.PrimitiveType<'integer'>;

    readonly totalPatents: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Aggregates patent-to-MeSH coverage and social signal correlation into a comprehensive report.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateCoverageReport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateCoverageReport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Aggregates patent-to-MeSH coverage and social signal correlation into a comprehensive report.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isComplete]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} [overallCoverage]
 * @param {ActionParam.PrimitiveType<"timestamp">} reportDate
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} [signalCorrelation]
 * @param {ActionParam.PrimitiveType<"integer">} totalCompounds
 * @param {ActionParam.PrimitiveType<"integer">} totalPatents
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateCoverageReport extends ActionDefinition<generateCoverageReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateCoverageReport';
    description: 'Aggregates patent-to-MeSH coverage and social signal correlation into a comprehensive report.';
    displayName: 'Generate Coverage Report';
    modifiedEntities: {
      CoverageReport: {
        created: true;
        modified: false;
      };
    };
    parameters: generateCoverageReport.ParamsDefinition;
    rid: 'ri.action.generate-coverage-report';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-coverage-report';

    signatures: generateCoverageReport.Signatures;
  };
  apiName: 'generateCoverageReport';
  type: 'action';
  unsanitizedApiName: 'generate-coverage-report';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateCoverageReport: generateCoverageReport = {
  apiName: 'generateCoverageReport',
  type: 'action',
  unsanitizedApiName: 'generate-coverage-report',
  osdkMetadata: $osdkMetadata,
};
