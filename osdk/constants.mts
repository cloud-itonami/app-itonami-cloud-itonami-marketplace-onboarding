export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-marketplace-onboarding" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-marketpl-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.marketplaceselleronboarding" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiMarketplaceOnb" as const;
export const ONTOLOGY_DISPLAY_NAME = "Federated Marketplace Seller Onboarding" as const;
export const ONTOLOGY_SUMMARY = "Ontology for self-serve seller onboarding coordination — application intake, eKYC evidence, AML screening, identity-concern flagging, and human-approved credential drafting." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/marketplace-seller-onboarding-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SellerApplication": "entityId",
  "EkycEvidenceRequest": "entityId",
  "AmlScreeningResult": "entityId",
  "IdentityConcernFlag": "entityId",
  "SellerCredentialDraft": "entityId",
  "OnboardingPhase": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-seller-application": {
    "objectType": "SellerApplication",
    "primaryKey": "entityId"
  },
  "request-ekyc-evidence": {
    "objectType": "EkycEvidenceRequest",
    "primaryKey": "entityId"
  },
  "record-aml-screening": {
    "objectType": "AmlScreeningResult",
    "primaryKey": "entityId"
  },
  "raise-identity-concern": {
    "objectType": "IdentityConcernFlag",
    "primaryKey": "entityId"
  },
  "draft-seller-credential": {
    "objectType": "SellerCredentialDraft",
    "primaryKey": "entityId"
  },
  "approve-seller-credential": {
    "objectType": "SellerCredentialDraft",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
