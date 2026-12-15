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
  description: "Common governed interface for cloud-itonami/app-itonami-car-sim-delivery under ADR-2608130100 and ADR-0093.",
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

export const objDeliverySurface = defineObject({
  apiName: "DeliverySurface",
  displayName: "Delivery Surface",
  pluralDisplayName: "Delivery Surfaces",
  description: "The appview surface that serves the car-sim demo to browsers, including static assets and WASM glue.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    surfaceName: str(),
    hostDomain: str(),
    isLive: bool(),
    lastDeployedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasmArtifact = defineObject({
  apiName: "WasmArtifact",
  displayName: "WASM Artifact",
  pluralDisplayName: "WASM Artifacts",
  description: "A compiled WebAssembly binary artifact produced by the upstream simulator build pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactName: str(),
    byteSize: int(),
    sha256Digest: str(),
    isValidated: bool(),
    builtAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBuildPipeline = defineObject({
  apiName: "BuildPipeline",
  displayName: "Build Pipeline",
  pluralDisplayName: "Build Pipelines",
  description: "The CI/CD pipeline that compiles the ClojureScript or WASM sources into deployable artifacts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineName: str(),
    triggerBranch: str(),
    status: str(),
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

export const objSimulatorRelease = defineObject({
  apiName: "SimulatorRelease",
  displayName: "Simulator Release",
  pluralDisplayName: "Simulator Releases",
  description: "A versioned release of the soft-body car simulator produced by the upstream repository.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    releaseTag: str(),
    sourceRepo: str(),
    controllerDid: str(),
    isPublished: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperationalCheck = defineObject({
  apiName: "OperationalCheck",
  displayName: "Operational Check",
  pluralDisplayName: "Operational Checks",
  description: "A runtime health or compatibility check performed against the delivery surface.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkName: str(),
    result: str(),
    detailMessage: str(),
    ranAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorRunbook = defineObject({
  apiName: "OperatorRunbook",
  displayName: "Operator Runbook",
  pluralDisplayName: "Operator Runbooks",
  description: "Documentation artifact describing how to operate, diagnose, or deploy the car-sim delivery surface.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    docPath: str(),
    title: str(),
    isCurrent: bool(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSurfaceHostsArtifact = defineLink({
  apiName: "surfaceHostsArtifact",
  one: {
    object: objDeliverySurface,
    metadata: {
      apiName: "hostedArtifacts",
      displayName: "hostedArtifacts",
      pluralDisplayName: "hostedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasmArtifact,
    metadata: {
      apiName: "hostingSurface",
      displayName: "hostingSurface",
      pluralDisplayName: "hostingSurface",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPipelineProducesArtifact = defineLink({
  apiName: "pipelineProducesArtifact",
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

export const linkReleaseContainsArtifact = defineLink({
  apiName: "releaseContainsArtifact",
  one: {
    object: objSimulatorRelease,
    metadata: {
      apiName: "releaseArtifacts",
      displayName: "releaseArtifacts",
      pluralDisplayName: "releaseArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasmArtifact,
    metadata: {
      apiName: "containingRelease",
      displayName: "containingRelease",
      pluralDisplayName: "containingRelease",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSurfaceSubjectToCheck = defineLink({
  apiName: "surfaceSubjectToCheck",
  one: {
    object: objDeliverySurface,
    metadata: {
      apiName: "subjectChecks",
      displayName: "subjectChecks",
      pluralDisplayName: "subjectChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperationalCheck,
    metadata: {
      apiName: "subjectSurface",
      displayName: "subjectSurface",
      pluralDisplayName: "subjectSurface",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRunbookCoversSurface = defineLink({
  apiName: "runbookCoversSurface",
  one: {
    object: objOperatorRunbook,
    metadata: {
      apiName: "coveredSurfaces",
      displayName: "coveredSurfaces",
      pluralDisplayName: "coveredSurfaces",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliverySurface,
    metadata: {
      apiName: "documentingRunbook",
      displayName: "documentingRunbook",
      pluralDisplayName: "documentingRunbook",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionValidateWasmArtifact = defineCreateObjectAction({
  objectType: objWasmArtifact,
  apiName: "validate-wasm-artifact",
  displayName: "Validate WASM Artifact",
  description: "Runs WebAssembly.validate against the artifact binary and updates the isValidated property.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactName: reqStr(),
    byteSize: reqInt(),
    sha256Digest: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTriggerBuildPipeline = defineCreateObjectAction({
  objectType: objBuildPipeline,
  apiName: "trigger-build-pipeline",
  displayName: "Trigger Build Pipeline",
  description: "Initiates a new build pipeline run for the specified branch and sets status to running.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipelineName: reqStr(),
    triggerBranch: reqStr(),
    status: reqStr(),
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
  description: "Marks a simulator release as published and registers it in the artifact catalog.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    releaseTag: reqStr(),
    sourceRepo: reqStr(),
    controllerDid: reqStr(),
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
  description: "Executes a named health check against the delivery surface and records the result.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkName: reqStr(),
    result: reqStr(),
    detailMessage: reqStr(),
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
  description: "Marks a delivery surface as live and updates the lastDeployedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    surfaceName: reqStr(),
    hostDomain: reqStr(),
    isLive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
