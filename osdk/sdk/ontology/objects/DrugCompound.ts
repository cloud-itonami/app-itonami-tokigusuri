import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PatentRecord } from './PatentRecord.js';
import type { MeshClassification } from './MeshClassification.js';
import type { SocialSignal } from './SocialSignal.js';
import type { CoverageReport } from './CoverageReport.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace DrugCompound {
  export type PropertyKeys =
    | 'compoundId'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'meshTerm'
    | 'patentCoverageScore'
    | 'therapeuticArea'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly meshClassifications: MeshClassification.ObjectSet;
    readonly patentRecords: PatentRecord.ObjectSet;
    readonly sourceReports: $SingleLinkAccessor<CoverageReport>;
    readonly sourceSignals: $SingleLinkAccessor<SocialSignal>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CompoundId'
     */
    readonly compoundId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeshTerm'
     */
    readonly meshTerm: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PatentCoverageScore'
     */
    readonly patentCoverageScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TherapeuticArea'
     */
    readonly therapeuticArea: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<DrugCompound, DrugCompound.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DrugCompound.Props = keyof DrugCompound.Props,
  > = $Osdk.Instance<DrugCompound, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DrugCompound.Props = keyof DrugCompound.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DrugCompound extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DrugCompound';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DrugCompound.ObjectSet;
    props: DrugCompound.Props;
    linksType: DrugCompound.Links;
    strictProps: DrugCompound.StrictProps;
    requiredProps: 'entityId';
    apiName: 'DrugCompound';
    description: 'A pharmaceutical compound or drug candidate linked to patent coverage and MeSH classification.';
    displayName: 'Drug Compound';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      meshClassifications: $ObjectMetadata.Link<MeshClassification, true>;
      patentRecords: $ObjectMetadata.Link<PatentRecord, true>;
      sourceReports: $ObjectMetadata.Link<CoverageReport, false>;
      sourceSignals: $ObjectMetadata.Link<SocialSignal, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CompoundId'
       */
      compoundId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeshTerm'
       */
      meshTerm: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PatentCoverageScore'
       */
      patentCoverageScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TherapeuticArea'
       */
      therapeuticArea: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.DrugCompound';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const DrugCompound = {
  type: 'object',
  apiName: 'DrugCompound',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DrugCompound',
  },
} satisfies DrugCompound & { internalDoNotUseMetadata: { rid: string } } as DrugCompound;
