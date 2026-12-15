export const REPO_FULL_NAME = "cloud-itonami/app-itonami-car-sim-delivery" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-car-sim-delivery-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.carsimdelivery" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCarSimDelivery" as const;
export const ONTOLOGY_DISPLAY_NAME = "Car Sim Delivery Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the car-sim delivery appview: the distribution surface that hosts a pre-built WASM soft-body car simulator, tracks its build artifacts, deployment state, and operational health." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/car-sim-delivery-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DeliverySurface": "entityId",
  "WasmArtifact": "entityId",
  "BuildPipeline": "entityId",
  "SimulatorRelease": "entityId",
  "OperationalCheck": "entityId",
  "OperatorRunbook": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "validate-wasm-artifact": {
    "objectType": "WasmArtifact",
    "primaryKey": "entityId"
  },
  "trigger-build-pipeline": {
    "objectType": "BuildPipeline",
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
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
