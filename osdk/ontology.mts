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
  description: "Common governed interface for cloud-itonami/app-itonami-actor-ameno under ADR-2608130100 and ADR-0093.",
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

export const objInferenceActor = defineObject({
  apiName: "InferenceActor",
  displayName: "Inference Actor",
  pluralDisplayName: "Inference Actors",
  description: "A WASM-based actor component that executes Kotoba model inference in-browser with bounded execution and capability isolation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorManifestUri: str(),
    wasmModuleDigest: str(),
    executionBudgetMs: int(),
    isSuspended: bool(),
    lastExecutedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaModelArtifact = defineObject({
  apiName: "KotobaModelArtifact",
  displayName: "Kotoba Model Artifact",
  pluralDisplayName: "Kotoba Model Artifacts",
  description: "A versioned, content-addressed model artifact (BitNet or ONNX) used for inference by Ameno actors.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modelDigest: str(),
    quantizationFormat: str(),
    parameterCount: int(),
    contextWindowTokens: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLoraAdapter = defineObject({
  apiName: "LoraAdapter",
  displayName: "LoRA Adapter",
  pluralDisplayName: "LoRA Adapters",
  description: "A low-rank adaptation artifact that can be hot-swapped onto a base Kotoba model for task-specific inference.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    adapterDigest: str(),
    rank: int(),
    targetModules: str(),
    isActive: bool(),
    trainedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRagIndex = defineObject({
  apiName: "RagIndex",
  displayName: "RAG Index",
  pluralDisplayName: "RAG Indexs",
  description: "A retrieval-augmented generation index that provides contextual grounding for Kotoba model inference via RAG-LoRA pipelines.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    embeddingModelDigest: str(),
    documentCount: int(),
    chunkSizeTokens: int(),
    lastReindexedAt: ts(),
    isConsistent: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExecutionLease = defineObject({
  apiName: "ExecutionLease",
  displayName: "Execution Lease",
  pluralDisplayName: "Execution Leases",
  description: "A time-bounded capability lease that governs actor execution, preventing unbounded mutation of the world model.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    grantedToActorId: str(),
    issuedAt: ts(),
    expiresAt: ts(),
    isRenewable: bool(),
    capabilityScope: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCharterRiderSession = defineObject({
  apiName: "CharterRiderSession",
  displayName: "Charter Rider Session",
  pluralDisplayName: "Charter Rider Sessions",
  description: "A training or inference session governed by the Charter Rider policy, enforcing charter constraints on actor behavior.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    charterDigest: str(),
    sessionType: str(),
    deviceBackend: str(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkExecutedByActor = defineLink({
  apiName: "executedByActor",
  one: {
    object: objKotobaModelArtifact,
    metadata: {
      apiName: "executingActors",
      displayName: "executingActors",
      pluralDisplayName: "executingActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInferenceActor,
    metadata: {
      apiName: "executedModel",
      displayName: "executedModel",
      pluralDisplayName: "executedModel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAdaptedByLora = defineLink({
  apiName: "adaptedByLora",
  one: {
    object: objKotobaModelArtifact,
    metadata: {
      apiName: "adapters",
      displayName: "adapters",
      pluralDisplayName: "adapters",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLoraAdapter,
    metadata: {
      apiName: "baseModel",
      displayName: "baseModel",
      pluralDisplayName: "baseModel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGroundedByRag = defineLink({
  apiName: "groundedByRag",
  one: {
    object: objInferenceActor,
    metadata: {
      apiName: "ragIndices",
      displayName: "ragIndices",
      pluralDisplayName: "ragIndices",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRagIndex,
    metadata: {
      apiName: "groundingActor",
      displayName: "groundingActor",
      pluralDisplayName: "groundingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedByLease = defineLink({
  apiName: "governedByLease",
  one: {
    object: objInferenceActor,
    metadata: {
      apiName: "activeLeases",
      displayName: "activeLeases",
      pluralDisplayName: "activeLeases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExecutionLease,
    metadata: {
      apiName: "governedActor",
      displayName: "governedActor",
      pluralDisplayName: "governedActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionForActor = defineLink({
  apiName: "sessionForActor",
  one: {
    object: objCharterRiderSession,
    metadata: {
      apiName: "sessionActors",
      displayName: "sessionActors",
      pluralDisplayName: "sessionActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInferenceActor,
    metadata: {
      apiName: "session",
      displayName: "session",
      pluralDisplayName: "session",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterInferenceActor = defineCreateObjectAction({
  objectType: objInferenceActor,
  apiName: "register-inference-actor",
  displayName: "Register Inference Actor",
  description: "Registers a new WASM inference actor with its manifest URI, WASM digest, and execution budget.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorManifestUri: reqStr(),
    wasmModuleDigest: reqStr(),
    executionBudgetMs: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteModelArtifact = defineCreateObjectAction({
  objectType: objKotobaModelArtifact,
  apiName: "promote-model-artifact",
  displayName: "Promote Model Artifact",
  description: "Promotes a model artifact to active status, making it available for actor inference.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modelDigest: reqStr(),
    quantizationFormat: reqStr(),
    parameterCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateLoraAdapter = defineCreateObjectAction({
  objectType: objLoraAdapter,
  apiName: "activate-lora-adapter",
  displayName: "Activate LoRA Adapter",
  description: "Activates a LoRA adapter, hot-swapping it onto the associated base model for inference.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    adapterDigest: reqStr(),
    rank: reqInt(),
    targetModules: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReindexRagCorpus = defineCreateObjectAction({
  objectType: objRagIndex,
  apiName: "reindex-rag-corpus",
  displayName: "Reindex RAG Corpus",
  description: "Triggers a full reindexing of the RAG corpus using the configured embedding model.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    embeddingModelDigest: reqStr(),
    documentCount: reqInt(),
    chunkSizeTokens: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenewExecutionLease = defineCreateObjectAction({
  objectType: objExecutionLease,
  apiName: "renew-execution-lease",
  displayName: "Renew Execution Lease",
  description: "Renews an expiring execution lease, extending the actor's bounded execution window.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    grantedToActorId: reqStr(),
    issuedAt: reqTs(),
    expiresAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseCharterSession = defineCreateObjectAction({
  objectType: objCharterRiderSession,
  apiName: "close-charter-session",
  displayName: "Close Charter Session",
  description: "Closes a Charter Rider session, recording completion timestamp and releasing resources.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    charterDigest: reqStr(),
    sessionType: reqStr(),
    deviceBackend: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
