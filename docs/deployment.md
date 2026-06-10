# [MGO] - Deployment

The release package can be downloaded from the artifacts of [the "Create release package" CI workflow][github-artifact].
The contents of the package can be hosted as an SPA, with non-existing routes being served the `index.html`.
Configuration can be provided by overwriting the `config.js` file with environment-specific values. The structure of this file is as follows:

```js
window.config = {
    enable_debug_mode: boolean,
    enable_missing_translation_errors: boolean,
    load_url: string,
    dva_url: string,
    pft_url: string,
    organizations_url: string,
    data_service_endpoints_url: string,
};
```

| Field                               | Description                                                                          | Default value                                                              |
| ----------------------------------- | ------------------------------------------------------------------------------------ | -------------------------------------------------------------------------- |
| `enable_debug_mode`                 | Enables URL based debug mode with `?debug=true` and `?debug=false`.                  | `false`                                                                    |
| `enable_missing_translation_errors` | Logs an error when an i18n message key is missing at runtime.                        | `true`                                                                     |
| `load_url`                          | The URL for the load service that is used by the app.                                | `'https://lo-ad.test.mgo.irealisatie.nl'`                                  |
| `dva_url`                           | The URL for the DVA service that is used by the app.                                 | `'https://dvp-proxy.test.mgo.irealisatie.nl'`                              |
| `pft_url`                           | The URL for the PFT service that is used by the app.                                 | `'https://app-api.test.mgo.irealisatie.nl'`                                |
| `organizations_url`                 | The URL for the organization index that is used for the organization search.         | `'https://lo-ad.test.mgo.irealisatie.nl/static/search/organizations.json'` |
| `data_service_endpoints_url`        | The URL for the data service endpoints index that belongs with the organization_url. | `'https://lo-ad.test.mgo.irealisatie.nl/static/search/endpoints.json'`     |

[MGO]: ../README.md
[github-artifact]: https://github.com/minvws/nl-mgo-app-web-private/actions/workflows/package.yml
