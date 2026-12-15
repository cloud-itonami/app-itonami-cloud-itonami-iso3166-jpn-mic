import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ComplianceObligation } from './ComplianceObligation.js';
import type { PublicSectorContract } from './PublicSectorContract.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace TelecomLicenseApplication {
  export type PropertyKeys =
    | 'applicantLegalName'
    | 'applicationId'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isPubliclyAccessible'
    | 'licenseCategory'
    | 'reviewStatus'
    | 'submissionDate'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly contract: $SingleLinkAccessor<PublicSectorContract>;
    readonly obligations: ComplianceObligation.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ApplicantLegalName'
     */
    readonly applicantLegalName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ApplicationId'
     */
    readonly applicationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsPubliclyAccessible'
     */
    readonly isPubliclyAccessible: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LicenseCategory'
     */
    readonly licenseCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewStatus'
     */
    readonly reviewStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubmissionDate'
     */
    readonly submissionDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TelecomLicenseApplication, TelecomLicenseApplication.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TelecomLicenseApplication.Props = keyof TelecomLicenseApplication.Props,
  > = $Osdk.Instance<TelecomLicenseApplication, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TelecomLicenseApplication.Props = keyof TelecomLicenseApplication.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TelecomLicenseApplication extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TelecomLicenseApplication';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TelecomLicenseApplication.ObjectSet;
    props: TelecomLicenseApplication.Props;
    linksType: TelecomLicenseApplication.Links;
    strictProps: TelecomLicenseApplication.StrictProps;
    requiredProps: 'entityId';
    apiName: 'TelecomLicenseApplication';
    description: 'A formal application filed with MIC for a telecommunications carrier license under the Telecommunications Business Act.';
    displayName: 'Telecom License Application';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      contract: $ObjectMetadata.Link<PublicSectorContract, false>;
      obligations: $ObjectMetadata.Link<ComplianceObligation, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ApplicantLegalName'
       */
      applicantLegalName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ApplicationId'
       */
      applicationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsPubliclyAccessible'
       */
      isPubliclyAccessible: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LicenseCategory'
       */
      licenseCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewStatus'
       */
      reviewStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubmissionDate'
       */
      submissionDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.TelecomLicenseApplication';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const TelecomLicenseApplication = {
  type: 'object',
  apiName: 'TelecomLicenseApplication',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TelecomLicenseApplication',
  },
} satisfies TelecomLicenseApplication & { internalDoNotUseMetadata: { rid: string } } as TelecomLicenseApplication;
