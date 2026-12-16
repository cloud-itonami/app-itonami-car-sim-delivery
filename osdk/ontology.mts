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

export const objWasmArtifact = defineObject({
  apiName: "WasmArtifact",
  displayName: "WASM Artifact",
  pluralDisplayName: "WASM Artifacts",
  description: "A compiled WebAssembly binary artifact produced by the build pipeline and validated for browser acceptance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactDigest: str(),
    validationPassed: bool(),
    buildTimestamp: ts(),
    sourceCommitHash: str(),
    artifactSizeBytes: int(),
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

export const objBuildPipeline = defineObject({
  apiName: "BuildPipeline",
  displayName: "Build Pipeline",
  pluralDisplayName: "Build Pipelines",
  description: "A CI/CD pipeline that compiles ClojureScript and WASM sources and produces deployable artifacts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineName: str(),
    lastRunTimestamp: ts(),
    pipelineStatus: str(),
    triggeredBy: str(),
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

export const objSimulatorRelease = defineObject({
  apiName: "SimulatorRelease",
  displayName: "Simulator Release",
  pluralDisplayName: "Simulator Releases",
  description: "A versioned release of the car simulator delivery surface, bundling validated WASM artifacts and frontend assets.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    releaseVersion: str(),
    releaseTimestamp: ts(),
    isPublished: bool(),
    releaseNotes: str(),
    controllerDid: str(),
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

export const objOperationalCheck = defineObject({
  apiName: "OperationalCheck",
  displayName: "Operational Check",
  pluralDisplayName: "Operational Checks",
  description: "An automated or manual verification step that validates the health and correctness of the delivery surface.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkName: str(),
    checkResult: str(),
    checkTimestamp: ts(),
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

export const objDeliverySurface = defineObject({
  apiName: "DeliverySurface",
  displayName: "Delivery Surface",
  pluralDisplayName: "Delivery Surfaces",
  description: "The public-facing appview that serves the car simulator demo to end users via Cloudflare Workers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    surfaceUrl: str(),
    isLive: bool(),
    lastDeployTimestamp: ts(),
    wranglerAccount: str(),
    frontendFramework: str(),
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

export const objOperatorRunbook = defineObject({
  apiName: "OperatorRunbook",
  displayName: "Operator Runbook",
  pluralDisplayName: "Operator Runbooks",
  description: "A documented procedure for operators to diagnose, deploy, or roll back the car simulator delivery surface.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runbookTitle: str(),
    runbookContent: str(),
    lastUpdatedTimestamp: ts(),
    requiresApproval: bool(),
    rollbackProcedure: str(),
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

export const linkProducesArtifact = defineLink({
  apiName: "producesArtifact",
  one: {
    object: objBuildPipeline,
    metadata: {
      apiName: "producedArtifacts",
      displayName: "producedArtifacts",
      pluralDisplayName: "producedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasmArtifact,
    metadata: {
      apiName: "producingPipeline",
      displayName: "producingPipeline",
      pluralDisplayName: "producingPipeline",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBundlesRelease = defineLink({
  apiName: "bundlesRelease",
  one: {
    object: objSimulatorRelease,
    metadata: {
      apiName: "bundledArtifacts",
      displayName: "bundledArtifacts",
      pluralDisplayName: "bundledArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasmArtifact,
    metadata: {
      apiName: "bundlingRelease",
      displayName: "bundlingRelease",
      pluralDisplayName: "bundlingRelease",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeploysToSurface = defineLink({
  apiName: "deploysToSurface",
  one: {
    object: objSimulatorRelease,
    metadata: {
      apiName: "deployedReleases",
      displayName: "deployedReleases",
      pluralDisplayName: "deployedReleases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliverySurface,
    metadata: {
      apiName: "deployingSurface",
      displayName: "deployingSurface",
      pluralDisplayName: "deployingSurface",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkValidatesArtifact = defineLink({
  apiName: "validatesArtifact",
  one: {
    object: objOperationalCheck,
    metadata: {
      apiName: "validatedArtifacts",
      displayName: "validatedArtifacts",
      pluralDisplayName: "validatedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasmArtifact,
    metadata: {
      apiName: "validatingCheck",
      displayName: "validatingCheck",
      pluralDisplayName: "validatingCheck",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGuidesSurface = defineLink({
  apiName: "guidesSurface",
  one: {
    object: objOperatorRunbook,
    metadata: {
      apiName: "guidedSurfaces",
      displayName: "guidedSurfaces",
      pluralDisplayName: "guidedSurfaces",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliverySurface,
    metadata: {
      apiName: "guidingRunbook",
      displayName: "guidingRunbook",
      pluralDisplayName: "guidingRunbook",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "carSimDeliveryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "carSimDeliveryGovernedRecords",
      displayName: "carSimDeliveryGovernedRecords",
      pluralDisplayName: "carSimDeliveryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasmArtifact,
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
  apiName: "carSimDeliveryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "carSimDeliveryDomainItems",
      displayName: "carSimDeliveryDomainItems",
      pluralDisplayName: "carSimDeliveryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasmArtifact,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionTriggerBuildPipeline = defineCreateObjectAction({
  objectType: objBuildPipeline,
  apiName: "trigger-build-pipeline",
  displayName: "Trigger Build Pipeline",
  description: "Initiates a new build pipeline run to compile ClojureScript and WASM sources from the current repository state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipelineName: reqStr(),
    lastRunTimestamp: reqTs(),
    pipelineStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateWasmArtifact = defineCreateObjectAction({
  objectType: objWasmArtifact,
  apiName: "validate-wasm-artifact",
  displayName: "Validate WASM Artifact",
  description: "Runs WebAssembly.validate against the artifact binary and records the pass/fail result along with a validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactDigest: reqStr(),
    validationPassed: reqBool(),
    buildTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishSimulatorRelease = defineCreateObjectAction({
  objectType: objSimulatorRelease,
  apiName: "publish-simulator-release",
  displayName: "Publish Simulator Release",
  description: "Promotes a simulator release to published status, making it available for deployment to the delivery surface.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    releaseVersion: reqStr(),
    releaseTimestamp: reqTs(),
    isPublished: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunOperationalCheck = defineCreateObjectAction({
  objectType: objOperationalCheck,
  apiName: "run-operational-check",
  displayName: "Run Operational Check",
  description: "Executes a named operational check (e.g., DNS resolution, WASM validation, audio asset load) against the current delivery surface state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkName: reqStr(),
    checkResult: reqStr(),
    checkTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteDeliverySurface = defineCreateObjectAction({
  objectType: objDeliverySurface,
  apiName: "promote-delivery-surface",
  displayName: "Promote Delivery Surface",
  description: "Sets the delivery surface to live status, routing traffic to the latest published simulator release.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    surfaceUrl: reqStr(),
    isLive: reqBool(),
    lastDeployTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateOperatorRunbook = defineCreateObjectAction({
  objectType: objOperatorRunbook,
  apiName: "update-operator-runbook",
  displayName: "Update Operator Runbook",
  description: "Applies content changes to an operator runbook and increments the last-updated timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runbookTitle: reqStr(),
    runbookContent: reqStr(),
    lastUpdatedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
