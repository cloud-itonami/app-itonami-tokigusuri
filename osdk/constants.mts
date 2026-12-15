export const REPO_FULL_NAME = "cloud-itonami/app-itonami-tokigusuri" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-tokigusuri-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tokigusuripharmapatentgraph" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiTokigusuri" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tokigusuri Pharma Patent Graph" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking pharmaceutical patent coverage, social signal analysis, and MeSH-based drug classification across the Tokigusuri analytical pipeline." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/tokigusuri-pharma-patent-graph-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PatentRecord": "entityId",
  "DrugCompound": "entityId",
  "SocialSignal": "entityId",
  "CoverageReport": "entityId",
  "DatomEmission": "entityId",
  "MeshClassification": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "emit-patent-datom": {
    "objectType": "DatomEmission",
    "primaryKey": "entityId"
  },
  "generate-coverage-report": {
    "objectType": "CoverageReport",
    "primaryKey": "entityId"
  },
  "classify-compound-mesh": {
    "objectType": "MeshClassification",
    "primaryKey": "entityId"
  },
  "analyze-social-signal": {
    "objectType": "SocialSignal",
    "primaryKey": "entityId"
  },
  "register-patent-record": {
    "objectType": "PatentRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
