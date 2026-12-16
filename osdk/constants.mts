export const REPO_FULL_NAME = "cloud-itonami/app-itonami-car-sim-delivery" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-car-sim-delivery-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.carsimdelivery" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCarSimDelivery" as const;
export const ONTOLOGY_DISPLAY_NAME = "Car-Sim Delivery Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology governing the delivery surface of a soft-body car simulator, covering WASM artifacts, build pipelines, simulator releases, operational checks, delivery surfaces, and operator runbooks." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "carSimDeliveryToRepositoryAnchor",
    "fromObject": "WasmArtifact",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "carSimDeliveryToCanonicalParent",
    "fromObject": "WasmArtifact",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/car-sim-delivery-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WasmArtifact": "entityId",
  "BuildPipeline": "entityId",
  "SimulatorRelease": "entityId",
  "OperationalCheck": "entityId",
  "DeliverySurface": "entityId",
  "OperatorRunbook": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "trigger-build-pipeline": {
    "objectType": "BuildPipeline",
    "primaryKey": "entityId"
  },
  "validate-wasm-artifact": {
    "objectType": "WasmArtifact",
    "primaryKey": "entityId"
  },
  "publish-simulator-release": {
    "objectType": "SimulatorRelease",
    "primaryKey": "entityId"
  },
  "run-operational-check": {
    "objectType": "OperationalCheck",
    "primaryKey": "entityId"
  },
  "promote-delivery-surface": {
    "objectType": "DeliverySurface",
    "primaryKey": "entityId"
  },
  "update-operator-runbook": {
    "objectType": "OperatorRunbook",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
