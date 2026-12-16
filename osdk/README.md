<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-tokigusuri — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-tokigusuri-v1`
- **Display Name**: Tokigusuri Pharma Patent Graph
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `tokigusuriPharmaPatentGraphToRepositoryAnchor` -> `gov.RepositoryAnchor`, `tokigusuriPharmaPatentGraphToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `DrugCompound` (PK: `entityId`) — A pharmaceutical compound tracked for patent mesh classification and social signal correlation.
- `PatentRecord` (PK: `entityId`) — A patent filing or grant record linked to drug compounds and MeSH classifications.
- `MeshClassification` (PK: `entityId`) — A MeSH descriptor classification node used to categorize drug compounds and patent coverage.
- `SocialSignal` (PK: `entityId`) — A social media or public discourse signal correlated with drug compound activity and patent trends.
- `DatomEmission` (PK: `entityId`) — A datom record emitted into the pharma patent graph for downstream reasoning and audit.
- `CoverageReport` (PK: `entityId`) — An aggregated report measuring patent-to-MeSH coverage across drug compounds and social signals.
