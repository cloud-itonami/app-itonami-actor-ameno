export const REPO_FULL_NAME = "cloud-itonami/app-itonami-actor-ameno" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-actor-ameno-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.actoramenoinference" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiActorAmeno" as const;
export const ONTOLOGY_DISPLAY_NAME = "Ameno Actor Inference Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for browser-local WASM inference actors, Kotoba model artifacts, LoRA adapters, RAG corpora, and bounded execution leases within the Kotoba actor runtime." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "actorAmenoInferenceToRepositoryAnchor",
    "fromObject": "InferenceActor",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "actorAmenoInferenceToCanonicalParent",
    "fromObject": "InferenceActor",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/actor-ameno-inference-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "InferenceActor": "entityId",
  "KotobaModelArtifact": "entityId",
  "LoraAdapter": "entityId",
  "RagIndex": "entityId",
  "ExecutionLease": "entityId",
  "CharterRiderSession": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-inference-actor": {
    "objectType": "InferenceActor",
    "primaryKey": "entityId"
  },
  "promote-model-artifact": {
    "objectType": "KotobaModelArtifact",
    "primaryKey": "entityId"
  },
  "activate-lora-adapter": {
    "objectType": "LoraAdapter",
    "primaryKey": "entityId"
  },
  "reindex-rag-corpus": {
    "objectType": "RagIndex",
    "primaryKey": "entityId"
  },
  "renew-execution-lease": {
    "objectType": "ExecutionLease",
    "primaryKey": "entityId"
  },
  "close-charter-session": {
    "objectType": "CharterRiderSession",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
