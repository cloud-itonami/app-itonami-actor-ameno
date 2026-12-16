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

export const objInferenceActor = defineObject({
  apiName: "InferenceActor",
  displayName: "Inference Actor",
  pluralDisplayName: "Inference Actors",
  description: "A browser-local WASM execution actor that resolves, verifies, and runs Kotoba model inference with bounded resource constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorManifestUri: str(),
    wasmModuleDigest: str(),
    registeredAt: ts(),
    lastHeartbeat: ts(),
    isActive: bool(),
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

export const objKotobaModelArtifact = defineObject({
  apiName: "KotobaModelArtifact",
  displayName: "Kotoba Model Artifact",
  pluralDisplayName: "Kotoba Model Artifacts",
  description: "A versioned Kotoba language model artifact with quantization metadata, training provenance, and promotion state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modelFamily: str(),
    quantizationBits: int(),
    parameterCount: int(),
    promotedAt: ts(),
    trainingRunId: str(),
    isPromoted: bool(),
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

export const objLoraAdapter = defineObject({
  apiName: "LoraAdapter",
  displayName: "LoRA Adapter",
  pluralDisplayName: "LoRA Adapters",
  description: "A low-rank adaptation layer that can be hot-swapped onto a base Kotoba model artifact for task-specific inference.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    adapterName: str(),
    rank: int(),
    alpha: dbl(),
    adapterDigest: str(),
    activatedAt: ts(),
    isActive: bool(),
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

export const objRagIndex = defineObject({
  apiName: "RagIndex",
  displayName: "RAG Index",
  pluralDisplayName: "RAG Indexs",
  description: "A retrieval-augmented generation corpus index with embedding metadata, shard topology, and reindex state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    corpusName: str(),
    embeddingDimension: int(),
    documentCount: int(),
    shardCount: int(),
    lastReindexedAt: ts(),
    isConsistent: bool(),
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

export const objExecutionLease = defineObject({
  apiName: "ExecutionLease",
  displayName: "Execution Lease",
  pluralDisplayName: "Execution Leases",
  description: "A time-bounded execution lease governing actor runtime access, renewable within governor boundaries.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    leaseToken: str(),
    issuedAt: ts(),
    expiresAt: ts(),
    renewalCount: int(),
    maxRenewals: int(),
    isRevoked: bool(),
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

export const objCharterRiderSession = defineObject({
  apiName: "CharterRiderSession",
  displayName: "Charter Rider Session",
  pluralDisplayName: "Charter Rider Sessions",
  description: "A governed training or evaluation session bound to a charter rider policy, tracking provenance and completion state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionName: str(),
    charterPolicyUri: str(),
    startedAt: ts(),
    closedAt: ts(),
    deviceType: str(),
    isClosed: bool(),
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

export const linkActorServesModel = defineLink({
  apiName: "actorServesModel",
  one: {
    object: objInferenceActor,
    metadata: {
      apiName: "servedModels",
      displayName: "servedModels",
      pluralDisplayName: "servedModels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaModelArtifact,
    metadata: {
      apiName: "servingActors",
      displayName: "servingActors",
      pluralDisplayName: "servingActors",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkModelCarriesAdapter = defineLink({
  apiName: "modelCarriesAdapter",
  one: {
    object: objKotobaModelArtifact,
    metadata: {
      apiName: "attachedAdapters",
      displayName: "attachedAdapters",
      pluralDisplayName: "attachedAdapters",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLoraAdapter,
    metadata: {
      apiName: "hostModel",
      displayName: "hostModel",
      pluralDisplayName: "hostModel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorUsesRagIndex = defineLink({
  apiName: "actorUsesRagIndex",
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
      apiName: "consumingActors",
      displayName: "consumingActors",
      pluralDisplayName: "consumingActors",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorHoldsLease = defineLink({
  apiName: "actorHoldsLease",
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
      apiName: "holderActor",
      displayName: "holderActor",
      pluralDisplayName: "holderActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionTrainsModel = defineLink({
  apiName: "sessionTrainsModel",
  one: {
    object: objCharterRiderSession,
    metadata: {
      apiName: "producedArtifacts",
      displayName: "producedArtifacts",
      pluralDisplayName: "producedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaModelArtifact,
    metadata: {
      apiName: "trainingSession",
      displayName: "trainingSession",
      pluralDisplayName: "trainingSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "actorAmenoInferenceToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "actorAmenoInferenceGovernedRecords",
      displayName: "actorAmenoInferenceGovernedRecords",
      pluralDisplayName: "actorAmenoInferenceGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInferenceActor,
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
  apiName: "actorAmenoInferenceToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "actorAmenoInferenceDomainItems",
      displayName: "actorAmenoInferenceDomainItems",
      pluralDisplayName: "actorAmenoInferenceDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInferenceActor,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterInferenceActor = defineCreateObjectAction({
  objectType: objInferenceActor,
  apiName: "register-inference-actor",
  displayName: "Register Inference Actor",
  description: "Registers a new browser-local WASM inference actor with manifest verification and integrity digest binding.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorManifestUri: reqStr(),
    wasmModuleDigest: reqStr(),
    registeredAt: reqTs(),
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
  description: "Promotes a validated Kotoba model artifact from staging to production, binding the validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modelFamily: reqStr(),
    quantizationBits: reqInt(),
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
  description: "Activates a LoRA adapter onto a base model artifact, verifying adapter digest and rank constraints.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    adapterName: reqStr(),
    rank: reqInt(),
    alpha: reqDbl(),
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
  description: "Triggers a full reindex of the RAG corpus across OPFS shards, updating embedding consistency.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    corpusName: reqStr(),
    embeddingDimension: reqInt(),
    documentCount: reqInt(),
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
  description: "Renews a time-bounded execution lease within governor boundaries, respecting max renewal limits.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    leaseToken: reqStr(),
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
  description: "Formally closes a charter rider session, recording completion timestamp and device provenance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionName: reqStr(),
    charterPolicyUri: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
