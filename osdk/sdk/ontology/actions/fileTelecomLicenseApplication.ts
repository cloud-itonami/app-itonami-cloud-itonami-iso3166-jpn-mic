import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileTelecomLicenseApplication {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    applicantLegalName: {
      displayName: 'ApplicantLegalName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    applicationId: {
      displayName: 'ApplicationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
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
    isPubliclyAccessible: {
      displayName: 'IsPubliclyAccessible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    licenseCategory: {
      displayName: 'LicenseCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewStatus: {
      displayName: 'ReviewStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    submissionDate: {
      displayName: 'SubmissionDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Creates a new telecom license application record and initiates the MIC review workflow.
   */
  export interface Params {
    readonly applicantLegalName: ActionParam.PrimitiveType<'string'>;

    readonly applicationId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPubliclyAccessible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly licenseCategory: ActionParam.PrimitiveType<'string'>;

    readonly reviewStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly submissionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new telecom license application record and initiates the MIC review workflow.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileTelecomLicenseApplication.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileTelecomLicenseApplication.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new telecom license application record and initiates the MIC review workflow.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} applicantLegalName
 * @param {ActionParam.PrimitiveType<"string">} applicationId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPubliclyAccessible]
 * @param {ActionParam.PrimitiveType<"string">} licenseCategory
 * @param {ActionParam.PrimitiveType<"string">} [reviewStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [submissionDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileTelecomLicenseApplication extends ActionDefinition<fileTelecomLicenseApplication.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileTelecomLicenseApplication';
    description: 'Creates a new telecom license application record and initiates the MIC review workflow.';
    displayName: 'File Telecom License Application';
    modifiedEntities: {
      TelecomLicenseApplication: {
        created: true;
        modified: false;
      };
    };
    parameters: fileTelecomLicenseApplication.ParamsDefinition;
    rid: 'ri.action.file-telecom-license-application';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-telecom-license-application';

    signatures: fileTelecomLicenseApplication.Signatures;
  };
  apiName: 'fileTelecomLicenseApplication';
  type: 'action';
  unsanitizedApiName: 'file-telecom-license-application';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileTelecomLicenseApplication: fileTelecomLicenseApplication = {
  apiName: 'fileTelecomLicenseApplication',
  type: 'action',
  unsanitizedApiName: 'file-telecom-license-application',
  osdkMetadata: $osdkMetadata,
};
