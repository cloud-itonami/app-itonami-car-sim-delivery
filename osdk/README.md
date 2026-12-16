<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-car-sim-delivery — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-car-sim-delivery-v1`
- **Display Name**: Car-Sim Delivery Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `carSimDeliveryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `carSimDeliveryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `WasmArtifact` (PK: `entityId`) — A compiled WebAssembly binary artifact produced by the build pipeline and validated for browser acceptance.
- `BuildPipeline` (PK: `entityId`) — A CI/CD pipeline that compiles ClojureScript and WASM sources and produces deployable artifacts.
- `SimulatorRelease` (PK: `entityId`) — A versioned release of the car simulator delivery surface, bundling validated WASM artifacts and frontend assets.
- `OperationalCheck` (PK: `entityId`) — An automated or manual verification step that validates the health and correctness of the delivery surface.
- `DeliverySurface` (PK: `entityId`) — The public-facing appview that serves the car simulator demo to end users via Cloudflare Workers.
- `OperatorRunbook` (PK: `entityId`) — A documented procedure for operators to diagnose, deploy, or roll back the car simulator delivery surface.
