/**
 * Configurations for parsing FHIR resource elements that can be reused across multiple resources.
 *
 * Notes:
 *   - Don't forget to also export the ResourceElementType from the `~/api/types` file to make it available for the mobile apps.
 */

export * from './nlCoreAddressInformation/nlCoreAddressInformation.js';
export * from './nlCoreContactInformation/nlCoreContactInformation.js';
export * from './nlCoreContactPerson/nlCoreContactPerson.js';
export * from './nlCoreNameInformation/nlCoreNameInformation.js';
