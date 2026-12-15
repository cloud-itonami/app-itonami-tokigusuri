import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-tokigusuri under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPatentRecord = defineObject({
  apiName: "PatentRecord",
  displayName: "Patent Record",
  pluralDisplayName: "Patent Records",
  description: "A pharmaceutical patent entry tracked in the seed graph, representing a unique patent filing with associated drug targets and claims.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    patentId: str(),
    filingDate: ts(),
    grantDate: ts(),
    claimCount: int(),
    isGranted: bool(),
    assigneeName: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDrugCompound = defineObject({
  apiName: "DrugCompound",
  displayName: "Drug Compound",
  pluralDisplayName: "Drug Compounds",
  description: "A pharmaceutical compound or drug candidate linked to patent coverage and MeSH classification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    compoundId: str(),
    meshTerm: str(),
    therapeuticArea: str(),
    patentCoverageScore: dbl(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialSignal = defineObject({
  apiName: "SocialSignal",
  displayName: "Social Signal",
  pluralDisplayName: "Social Signals",
  description: "A social media post or signal captured by the Tokigusuri social analysis pipeline, used to gauge public discourse around pharmaceutical topics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    postId: str(),
    platform: str(),
    sentimentScore: dbl(),
    engagementCount: int(),
    postedAt: ts(),
    machineState: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoverageReport = defineObject({
  apiName: "CoverageReport",
  displayName: "Coverage Report",
  pluralDisplayName: "Coverage Reports",
  description: "An analytical report summarizing patent coverage across drug compounds, generated by the coverage_report method.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportId: str(),
    generatedAt: ts(),
    compoundCount: int(),
    averageCoverage: dbl(),
    isComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDatomEmission = defineObject({
  apiName: "DatomEmission",
  displayName: "Datom Emission",
  pluralDisplayName: "Datom Emissions",
  description: "A datom (data atom) emitted by the datom_emit method into the graph database, representing a single fact assertion.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    datomId: str(),
    emittedAt: ts(),
    txId: int(),
    isVerified: bool(),
    sourceMethod: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeshClassification = defineObject({
  apiName: "MeshClassification",
  displayName: "MeSH Classification",
  pluralDisplayName: "MeSH Classifications",
  description: "A MeSH (Medical Subject Headings) classification node used to categorize drug compounds and patent subject matter.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    meshId: str(),
    descriptorName: str(),
    treeDepth: int(),
    isPrimary: bool(),
    scopeNote: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCompoundPatentCoverage = defineLink({
  apiName: "compoundPatentCoverage",
  one: {
    object: objDrugCompound,
    metadata: {
      apiName: "patentRecords",
      displayName: "patentRecords",
      pluralDisplayName: "patentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPatentRecord,
    metadata: {
      apiName: "coveredCompounds",
      displayName: "coveredCompounds",
      pluralDisplayName: "coveredCompounds",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCompoundMeshTerm = defineLink({
  apiName: "compoundMeshTerm",
  one: {
    object: objDrugCompound,
    metadata: {
      apiName: "meshClassifications",
      displayName: "meshClassifications",
      pluralDisplayName: "meshClassifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeshClassification,
    metadata: {
      apiName: "classifiedCompounds",
      displayName: "classifiedCompounds",
      pluralDisplayName: "classifiedCompounds",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSocialSignalCompound = defineLink({
  apiName: "socialSignalCompound",
  one: {
    object: objSocialSignal,
    metadata: {
      apiName: "relatedCompounds",
      displayName: "relatedCompounds",
      pluralDisplayName: "relatedCompounds",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDrugCompound,
    metadata: {
      apiName: "sourceSignals",
      displayName: "sourceSignals",
      pluralDisplayName: "sourceSignals",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoverageReportCompound = defineLink({
  apiName: "coverageReportCompound",
  one: {
    object: objCoverageReport,
    metadata: {
      apiName: "analyzedCompounds",
      displayName: "analyzedCompounds",
      pluralDisplayName: "analyzedCompounds",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDrugCompound,
    metadata: {
      apiName: "sourceReports",
      displayName: "sourceReports",
      pluralDisplayName: "sourceReports",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDatomEmissionPatent = defineLink({
  apiName: "datomEmissionPatent",
  one: {
    object: objDatomEmission,
    metadata: {
      apiName: "emittedPatents",
      displayName: "emittedPatents",
      pluralDisplayName: "emittedPatents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPatentRecord,
    metadata: {
      apiName: "sourceEmissions",
      displayName: "sourceEmissions",
      pluralDisplayName: "sourceEmissions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionEmitPatentDatom = defineCreateObjectAction({
  objectType: objDatomEmission,
  apiName: "emit-patent-datom",
  displayName: "Emit Patent Datom",
  description: "Creates a new datom emission record for a patent record, invoking the datom_emit method to assert the fact into the graph database.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    datomId: reqStr(),
    emittedAt: reqTs(),
    txId: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateCoverageReport = defineCreateObjectAction({
  objectType: objCoverageReport,
  apiName: "generate-coverage-report",
  displayName: "Generate Coverage Report",
  description: "Triggers the coverage_report method to produce a new analytical report summarizing patent coverage across all linked drug compounds.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportId: reqStr(),
    generatedAt: reqTs(),
    compoundCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionClassifyCompoundMesh = defineCreateObjectAction({
  objectType: objMeshClassification,
  apiName: "classify-compound-mesh",
  displayName: "Classify Compound MeSH",
  description: "Assigns or updates a MeSH classification for a drug compound using the mesh method, ensuring proper hierarchical categorization.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    meshId: reqStr(),
    descriptorName: reqStr(),
    treeDepth: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAnalyzeSocialSignal = defineCreateObjectAction({
  objectType: objSocialSignal,
  apiName: "analyze-social-signal",
  displayName: "Analyze Social Signal",
  description: "Runs the analyze method on a social signal to compute sentiment, engagement metrics, and update the state machine transition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    postId: reqStr(),
    platform: reqStr(),
    sentimentScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterPatentRecord = defineCreateObjectAction({
  objectType: objPatentRecord,
  apiName: "register-patent-record",
  displayName: "Register Patent Record",
  description: "Registers a new pharmaceutical patent record into the ontology, establishing its initial state and linking it to relevant drug compounds.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    patentId: reqStr(),
    filingDate: reqTs(),
    grantDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
