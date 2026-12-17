import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objTelecomLicenseApplication = defineObject({
  apiName: "TelecomLicenseApplication",
  displayName: "Telecom License Application",
  pluralDisplayName: "Telecom License Applications",
  description: "A formal application filed with MIC for a telecommunications carrier license under the Telecommunications Business Act.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    applicationId: str(),
    applicantLegalName: str(),
    licenseCategory: str(),
    submissionDate: ts(),
    reviewStatus: str(),
    isPubliclyAccessible: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBroadcastingLicenseRecord = defineObject({
  apiName: "BroadcastingLicenseRecord",
  displayName: "Broadcasting License Record",
  pluralDisplayName: "Broadcasting License Records",
  description: "A record tracking broadcasting-license status and obligations under the Broadcasting Act for operators delivering public-sector broadcast contracts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    licenseRecordId: str(),
    licenseHolderName: str(),
    broadcastCategory: str(),
    issuanceDate: ts(),
    expiryDate: ts(),
    complianceScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceObligation = defineObject({
  apiName: "ComplianceObligation",
  displayName: "Compliance Obligation",
  pluralDisplayName: "Compliance Obligations",
  description: "A discrete regulatory obligation imposed by MIC or the Broadcasting Regulation Commission that an operator must satisfy.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    obligationId: str(),
    regulatoryBasis: str(),
    obligationDescription: str(),
    deadline: ts(),
    isFulfilled: bool(),
    severityLevel: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable, append-only entry in the compliance audit trail recording a verification event or finding.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ledgerEntryId: str(),
    eventTimestamp: ts(),
    findingSummary: str(),
    auditorIdentifier: str(),
    evidenceHash: str(),
    isTamperEvident: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublicSectorContract = defineObject({
  apiName: "PublicSectorContract",
  displayName: "Public-Sector Contract",
  pluralDisplayName: "Public-Sector Contracts",
  description: "A government contract awarded to an operator for telecom, network, or broadcasting services under MIC governance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractId: str(),
    awardingAgency: str(),
    contractValue: dbl(),
    effectiveDate: ts(),
    terminationDate: ts(),
    isPubliclyDisclosed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryFramework = defineObject({
  apiName: "RegulatoryFramework",
  displayName: "Regulatory Framework",
  pluralDisplayName: "Regulatory Frameworks",
  description: "A versioned regulatory framework (statute, rule, or guideline) governing telecom or broadcasting compliance in Japan.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    frameworkId: str(),
    frameworkName: str(),
    issuingAuthority: str(),
    effectiveDate: ts(),
    revisionCount: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkApplicationCarriesObligation = defineLink({
  apiName: "applicationCarriesObligation",
  one: {
    object: objTelecomLicenseApplication,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "application",
      displayName: "application",
      pluralDisplayName: "application",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBroadcastingLicenseTriggersObligation = defineLink({
  apiName: "broadcastingLicenseTriggersObligation",
  one: {
    object: objBroadcastingLicenseRecord,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "licenseRecord",
      displayName: "licenseRecord",
      pluralDisplayName: "licenseRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPublicContractRequiresLicense = defineLink({
  apiName: "publicContractRequiresLicense",
  one: {
    object: objPublicSectorContract,
    metadata: {
      apiName: "requiredApplications",
      displayName: "requiredApplications",
      pluralDisplayName: "requiredApplications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTelecomLicenseApplication,
    metadata: {
      apiName: "contract",
      displayName: "contract",
      pluralDisplayName: "contract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditEntryVerifiesObligation = defineLink({
  apiName: "auditEntryVerifiesObligation",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "verifiedObligations",
      displayName: "verifiedObligations",
      pluralDisplayName: "verifiedObligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "auditEntry",
      displayName: "auditEntry",
      pluralDisplayName: "auditEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFrameworkGovernsObligation = defineLink({
  apiName: "frameworkGovernsObligation",
  one: {
    object: objRegulatoryFramework,
    metadata: {
      apiName: "governedObligations",
      displayName: "governedObligations",
      pluralDisplayName: "governedObligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "framework",
      displayName: "framework",
      pluralDisplayName: "framework",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionFileTelecomLicenseApplication = defineCreateObjectAction({
  objectType: objTelecomLicenseApplication,
  apiName: "file-telecom-license-application",
  displayName: "File Telecom License Application",
  description: "Creates a new telecom license application record and initiates the MIC review workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    applicationId: reqStr(),
    applicantLegalName: reqStr(),
    licenseCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFulfillComplianceObligation = defineCreateObjectAction({
  objectType: objComplianceObligation,
  apiName: "fulfill-compliance-obligation",
  displayName: "Fulfill Compliance Obligation",
  description: "Marks a compliance obligation as fulfilled and appends a verification entry to the audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    obligationId: reqStr(),
    regulatoryBasis: reqStr(),
    obligationDescription: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditFinding = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-finding",
  displayName: "Record Audit Finding",
  description: "Appends a new tamper-evident audit ledger entry documenting a compliance verification event.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ledgerEntryId: reqStr(),
    eventTimestamp: reqTs(),
    findingSummary: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterPublicSectorContract = defineCreateObjectAction({
  objectType: objPublicSectorContract,
  apiName: "register-public-sector-contract",
  displayName: "Register Public-Sector Contract",
  description: "Registers a new MIC-governed public-sector contract and links it to required license applications.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contractId: reqStr(),
    awardingAgency: reqStr(),
    contractValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateRegulatoryFrameworkVersion = defineCreateObjectAction({
  objectType: objRegulatoryFramework,
  apiName: "update-regulatory-framework-version",
  displayName: "Update Regulatory Framework Version",
  description: "Incorporates a new revision into an existing regulatory framework and propagates affected obligations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    frameworkId: reqStr(),
    frameworkName: reqStr(),
    issuingAuthority: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
