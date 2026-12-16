export const REPO_FULL_NAME = "cloud-itonami/app-itonami-tokigusuri" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-tokigusuri-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tokigusuripharmapatentgraph" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiTokigusuri" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tokigusuri Pharma Patent Graph" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking drug compounds, patent records, MeSH classifications, social signals, datom emissions, and coverage reports in a pharma patent intelligence pipeline." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "tokigusuriPharmaPatentGraphToRepositoryAnchor",
    "fromObject": "DrugCompound",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "tokigusuriPharmaPatentGraphToCanonicalParent",
    "fromObject": "DrugCompound",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/tokigusuri-pharma-patent-graph-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DrugCompound": "entityId",
  "PatentRecord": "entityId",
  "MeshClassification": "entityId",
  "SocialSignal": "entityId",
  "DatomEmission": "entityId",
  "CoverageReport": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-patent-record": {
    "objectType": "PatentRecord",
    "primaryKey": "entityId"
  },
  "classify-compound-mesh": {
    "objectType": "DrugCompound",
    "primaryKey": "entityId"
  },
  "analyze-social-signal": {
    "objectType": "SocialSignal",
    "primaryKey": "entityId"
  },
  "emit-patent-datom": {
    "objectType": "DatomEmission",
    "primaryKey": "entityId"
  },
  "generate-coverage-report": {
    "objectType": "CoverageReport",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
