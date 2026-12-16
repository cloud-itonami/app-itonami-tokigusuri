import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDrugCompound = defineObject({
  apiName: "DrugCompound",
  displayName: "Drug Compound",
  pluralDisplayName: "Drug Compounds",
  description: "A pharmaceutical compound tracked for patent mesh classification and social signal correlation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    compoundName: str(),
    casNumber: str(),
    meshId: str(),
    classificationStatus: str(),
    patentCount: int(),
    signalScore: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPatentRecord = defineObject({
  apiName: "PatentRecord",
  displayName: "Patent Record",
  pluralDisplayName: "Patent Records",
  description: "A patent filing or grant record linked to drug compounds and MeSH classifications.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    patentNumber: str(),
    filingDate: ts(),
    grantDate: ts(),
    jurisdiction: str(),
    claimsCount: int(),
    meshCoverage: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeshClassification = defineObject({
  apiName: "MeshClassification",
  displayName: "MeSH Classification",
  pluralDisplayName: "MeSH Classifications",
  description: "A MeSH descriptor classification node used to categorize drug compounds and patent coverage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    meshTerm: str(),
    meshId: str(),
    treeLevel: int(),
    compoundCount: int(),
    patentCount: int(),
    isCanonical: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialSignal = defineObject({
  apiName: "SocialSignal",
  displayName: "Social Signal",
  pluralDisplayName: "Social Signals",
  description: "A social media or public discourse signal correlated with drug compound activity and patent trends.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    platform: str(),
    signalText: str(),
    sentimentScore: dbl(),
    engagementCount: int(),
    compoundMentioned: bool(),
    capturedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDatomEmission = defineObject({
  apiName: "DatomEmission",
  displayName: "Datom Emission",
  pluralDisplayName: "Datom Emissions",
  description: "A datom record emitted into the pharma patent graph for downstream reasoning and audit.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    datomTx: int(),
    datomE: str(),
    datomA: str(),
    datomV: str(),
    emittedAt: ts(),
    isVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoverageReport = defineObject({
  apiName: "CoverageReport",
  displayName: "Coverage Report",
  pluralDisplayName: "Coverage Reports",
  description: "An aggregated report measuring patent-to-MeSH coverage across drug compounds and social signals.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportDate: ts(),
    totalCompounds: int(),
    totalPatents: int(),
    overallCoverage: dbl(),
    signalCorrelation: dbl(),
    isComplete: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCompoundPatentLink = defineLink({
  apiName: "compoundPatentLink",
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
      apiName: "compoundRecord",
      displayName: "compoundRecord",
      pluralDisplayName: "compoundRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCompoundMeshLink = defineLink({
  apiName: "compoundMeshLink",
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
      apiName: "compoundRecord",
      displayName: "compoundRecord",
      pluralDisplayName: "compoundRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPatentMeshLink = defineLink({
  apiName: "patentMeshLink",
  one: {
    object: objPatentRecord,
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
      apiName: "patentRecord",
      displayName: "patentRecord",
      pluralDisplayName: "patentRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCompoundSignalLink = defineLink({
  apiName: "compoundSignalLink",
  one: {
    object: objDrugCompound,
    metadata: {
      apiName: "socialSignals",
      displayName: "socialSignals",
      pluralDisplayName: "socialSignals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialSignal,
    metadata: {
      apiName: "compoundRecord",
      displayName: "compoundRecord",
      pluralDisplayName: "compoundRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReportDatomLink = defineLink({
  apiName: "reportDatomLink",
  one: {
    object: objCoverageReport,
    metadata: {
      apiName: "datomEmissions",
      displayName: "datomEmissions",
      pluralDisplayName: "datomEmissions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDatomEmission,
    metadata: {
      apiName: "coverageReport",
      displayName: "coverageReport",
      pluralDisplayName: "coverageReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "tokigusuriPharmaPatentGraphToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "tokigusuriPharmaPatentGraphGovernedRecords",
      displayName: "tokigusuriPharmaPatentGraphGovernedRecords",
      pluralDisplayName: "tokigusuriPharmaPatentGraphGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDrugCompound,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "tokigusuriPharmaPatentGraphToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "tokigusuriPharmaPatentGraphDomainItems",
      displayName: "tokigusuriPharmaPatentGraphDomainItems",
      pluralDisplayName: "tokigusuriPharmaPatentGraphDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDrugCompound,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterPatentRecord = defineCreateObjectAction({
  objectType: objPatentRecord,
  apiName: "register-patent-record",
  displayName: "Register Patent Record",
  description: "Registers a new patent record into the ontology with jurisdiction, claims, and mesh coverage data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    patentNumber: reqStr(),
    filingDate: reqTs(),
    grantDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionClassifyCompoundMesh = defineCreateObjectAction({
  objectType: objDrugCompound,
  apiName: "classify-compound-mesh",
  displayName: "Classify Compound Mesh",
  description: "Assigns or updates the MeSH classification for a drug compound based on patent claim analysis.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    compoundName: reqStr(),
    casNumber: reqStr(),
    meshId: reqStr(),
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
  description: "Computes sentiment and engagement metrics for a social signal and links it to relevant drug compounds.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    platform: reqStr(),
    signalText: reqStr(),
    sentimentScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEmitPatentDatom = defineCreateObjectAction({
  objectType: objDatomEmission,
  apiName: "emit-patent-datom",
  displayName: "Emit Patent Datom",
  description: "Emits a datom record into the pharma patent graph for downstream reasoning and audit trail.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    datomTx: reqInt(),
    datomE: reqStr(),
    datomA: reqStr(),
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
  description: "Aggregates patent-to-MeSH coverage and social signal correlation into a comprehensive report.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportDate: reqTs(),
    totalCompounds: reqInt(),
    totalPatents: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
