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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-marketplace-onboarding under ADR-2608130100 and ADR-0093.",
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

export const objSellerApplication = defineObject({
  apiName: "SellerApplication",
  displayName: "Seller Application",
  pluralDisplayName: "Seller Applications",
  description: "A seller's intake record for marketplace participation, tracking the full lifecycle from submission through credential issuance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sellerName: str(),
    jurisdictionCode: str(),
    submittedAt: ts(),
    status: str(),
    isFederated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEkycEvidenceRequest = defineObject({
  apiName: "EkycEvidenceRequest",
  displayName: "eKYC Evidence Request",
  pluralDisplayName: "eKYC Evidence Requests",
  description: "A request for specific identity-verification evidence from the seller, composed from the kotoba-lang/ekyc contract.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    documentType: str(),
    requestedAt: ts(),
    fulfilledAt: ts(),
    isFulfilled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAmlScreeningResult = defineObject({
  apiName: "AmlScreeningResult",
  displayName: "AML Screening Result",
  pluralDisplayName: "AML Screening Results",
  description: "Recorded outcome of an anti-money-laundering screening run against the seller, sourced from kotoba-lang/aml.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    screeningEngine: str(),
    riskScore: dbl(),
    screenedAt: ts(),
    isAdverseMatch: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIdentityConcernFlag = defineObject({
  apiName: "IdentityConcernFlag",
  displayName: "Identity Concern Flag",
  pluralDisplayName: "Identity Concern Flags",
  description: "A flag raised when identity evidence or screening results warrant human review before credential issuance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernType: str(),
    raisedAt: ts(),
    isResolved: bool(),
    severity: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSellerCredentialDraft = defineObject({
  apiName: "SellerCredentialDraft",
  displayName: "Seller Credential Draft",
  pluralDisplayName: "Seller Credential Drafts",
  description: "A draft seller credential awaiting human approval — the human always signs the credential per the blueprint invariant.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    credentialType: str(),
    draftedAt: ts(),
    approvedAt: ts(),
    isApproved: bool(),
    signerKeyId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOnboardingPhase = defineObject({
  apiName: "OnboardingPhase",
  displayName: "Onboarding Phase",
  pluralDisplayName: "Onboarding Phases",
  description: "A named phase in the seller-onboarding StateGraph, mirroring the phase.cljk module's phase transitions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    enteredAt: ts(),
    exitedAt: ts(),
    isCurrent: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasEvidenceRequest = defineLink({
  apiName: "hasEvidenceRequest",
  one: {
    object: objSellerApplication,
    metadata: {
      apiName: "evidenceRequests",
      displayName: "evidenceRequests",
      pluralDisplayName: "evidenceRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEkycEvidenceRequest,
    metadata: {
      apiName: "application",
      displayName: "application",
      pluralDisplayName: "application",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasScreeningResult = defineLink({
  apiName: "hasScreeningResult",
  one: {
    object: objSellerApplication,
    metadata: {
      apiName: "screeningResults",
      displayName: "screeningResults",
      pluralDisplayName: "screeningResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAmlScreeningResult,
    metadata: {
      apiName: "application",
      displayName: "application",
      pluralDisplayName: "application",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRaisedConcernFlag = defineLink({
  apiName: "raisedConcernFlag",
  one: {
    object: objAmlScreeningResult,
    metadata: {
      apiName: "concernFlags",
      displayName: "concernFlags",
      pluralDisplayName: "concernFlags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIdentityConcernFlag,
    metadata: {
      apiName: "screeningResult",
      displayName: "screeningResult",
      pluralDisplayName: "screeningResult",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProducesCredentialDraft = defineLink({
  apiName: "producesCredentialDraft",
  one: {
    object: objSellerApplication,
    metadata: {
      apiName: "credentialDrafts",
      displayName: "credentialDrafts",
      pluralDisplayName: "credentialDrafts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSellerCredentialDraft,
    metadata: {
      apiName: "application",
      displayName: "application",
      pluralDisplayName: "application",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTracksPhase = defineLink({
  apiName: "tracksPhase",
  one: {
    object: objSellerApplication,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOnboardingPhase,
    metadata: {
      apiName: "application",
      displayName: "application",
      pluralDisplayName: "application",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitSellerApplication = defineCreateObjectAction({
  objectType: objSellerApplication,
  apiName: "submit-seller-application",
  displayName: "Submit Seller Application",
  description: "Creates a new seller application record and transitions it into the intake phase.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sellerName: reqStr(),
    jurisdictionCode: reqStr(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRequestEkycEvidence = defineCreateObjectAction({
  objectType: objEkycEvidenceRequest,
  apiName: "request-ekyc-evidence",
  displayName: "Request eKYC Evidence",
  description: "Creates an evidence request linked to the seller's application, specifying the document type needed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    documentType: reqStr(),
    requestedAt: reqTs(),
    fulfilledAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAmlScreening = defineCreateObjectAction({
  objectType: objAmlScreeningResult,
  apiName: "record-aml-screening",
  displayName: "Record AML Screening",
  description: "Records the outcome of an AML screening run against the seller, including risk score and adverse-match status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    screeningEngine: reqStr(),
    riskScore: reqDbl(),
    screenedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRaiseIdentityConcern = defineCreateObjectAction({
  objectType: objIdentityConcernFlag,
  apiName: "raise-identity-concern",
  displayName: "Raise Identity Concern",
  description: "Flags an identity concern on a seller application when evidence quality or screening results warrant human review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernType: reqStr(),
    raisedAt: reqTs(),
    isResolved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDraftSellerCredential = defineCreateObjectAction({
  objectType: objSellerCredentialDraft,
  apiName: "draft-seller-credential",
  displayName: "Draft Seller Credential",
  description: "Creates a draft credential for human approval once all evidence and screening checks are satisfied.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    credentialType: reqStr(),
    draftedAt: reqTs(),
    approvedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveSellerCredential = defineCreateObjectAction({
  objectType: objSellerCredentialDraft,
  apiName: "approve-seller-credential",
  displayName: "Approve Seller Credential",
  description: "Records human approval of a credential draft, capturing the signer's key identifier and approval timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    credentialType: reqStr(),
    draftedAt: reqTs(),
    approvedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
