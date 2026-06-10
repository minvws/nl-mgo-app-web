/**
 * Note:
 *   These values will be overwritten when serving the application from the docker container.
 *   See the root README.md "Quick run" for more information.
 */
window.config = {
    enable_debug_logging: true,
    enable_debug_mode: true,
    enable_missing_translation_errors: true,
    load_url: 'https://lo-ad.test.mgo.irealisatie.nl',
    dva_url: 'https://dvp-proxy.test.mgo.irealisatie.nl',
    pft_url: 'https://app-api.test.mgo.irealisatie.nl',
    organizations_url: 'https://lo-ad.test.mgo.irealisatie.nl/static/search/organizations.json',
    data_service_endpoints_url:
        'https://lo-ad.test.mgo.irealisatie.nl/static/search/endpoints.json',
    data_service_auth_organization_ids: ['mock-interoplab-hospital'],
};
