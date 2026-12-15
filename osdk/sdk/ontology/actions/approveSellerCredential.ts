import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveSellerCredential {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvedAt: {
      displayName: 'ApprovedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    credentialType: {
      displayName: 'CredentialType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    draftedAt: {
      displayName: 'DraftedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    signerKeyId: {
      displayName: 'SignerKeyId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Records human approval of a credential draft, capturing the signer's key identifier and approval timestamp.
   */
  export interface Params {
    readonly approvedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly credentialType: ActionParam.PrimitiveType<'string'>;

    readonly draftedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly signerKeyId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records human approval of a credential draft, capturing the signer's key identifier and approval timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveSellerCredential.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveSellerCredential.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records human approval of a credential draft, capturing the signer's key identifier and approval timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} approvedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} credentialType
 * @param {ActionParam.PrimitiveType<"timestamp">} draftedAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"string">} [signerKeyId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveSellerCredential extends ActionDefinition<approveSellerCredential.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveSellerCredential';
    description: "Records human approval of a credential draft, capturing the signer's key identifier and approval timestamp.";
    displayName: 'Approve Seller Credential';
    modifiedEntities: {
      SellerCredentialDraft: {
        created: true;
        modified: false;
      };
    };
    parameters: approveSellerCredential.ParamsDefinition;
    rid: 'ri.action.approve-seller-credential';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-seller-credential';

    signatures: approveSellerCredential.Signatures;
  };
  apiName: 'approveSellerCredential';
  type: 'action';
  unsanitizedApiName: 'approve-seller-credential';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveSellerCredential: approveSellerCredential = {
  apiName: 'approveSellerCredential',
  type: 'action',
  unsanitizedApiName: 'approve-seller-credential',
  osdkMetadata: $osdkMetadata,
};
