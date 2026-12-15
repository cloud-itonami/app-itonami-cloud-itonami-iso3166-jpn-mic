export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-jpn-mic" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mictelecombroadcastingcompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166JpnMic" as const;
export const ONTOLOGY_DISPLAY_NAME = "MIC Telecom & Broadcasting Licensing Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for navigating telecommunications carrier licensing and broadcasting-license compliance under the Telecommunications Business Act (電気通信事業法) for operators serving MIC-governed public-sector co" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mic-telecom-broadcasting-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TelecomLicenseApplication": "entityId",
  "BroadcastingLicenseRecord": "entityId",
  "ComplianceObligation": "entityId",
  "AuditLedgerEntry": "entityId",
  "PublicSectorContract": "entityId",
  "RegulatoryFramework": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "file-telecom-license-application": {
    "objectType": "TelecomLicenseApplication",
    "primaryKey": "entityId"
  },
  "fulfill-compliance-obligation": {
    "objectType": "ComplianceObligation",
    "primaryKey": "entityId"
  },
  "record-audit-finding": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "register-public-sector-contract": {
    "objectType": "PublicSectorContract",
    "primaryKey": "entityId"
  },
  "update-regulatory-framework-version": {
    "objectType": "RegulatoryFramework",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
