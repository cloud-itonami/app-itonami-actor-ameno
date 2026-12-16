<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-actor-ameno — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-actor-ameno-v1`
- **Display Name**: Ameno Actor Inference Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `actorAmenoInferenceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `actorAmenoInferenceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `InferenceActor` (PK: `entityId`) — A browser-local WASM execution actor that resolves, verifies, and runs Kotoba model inference with bounded resource constraints.
- `KotobaModelArtifact` (PK: `entityId`) — A versioned Kotoba language model artifact with quantization metadata, training provenance, and promotion state.
- `LoraAdapter` (PK: `entityId`) — A low-rank adaptation layer that can be hot-swapped onto a base Kotoba model artifact for task-specific inference.
- `RagIndex` (PK: `entityId`) — A retrieval-augmented generation corpus index with embedding metadata, shard topology, and reindex state.
- `ExecutionLease` (PK: `entityId`) — A time-bounded execution lease governing actor runtime access, renewable within governor boundaries.
- `CharterRiderSession` (PK: `entityId`) — A governed training or evaluation session bound to a charter rider policy, tracking provenance and completion state.
