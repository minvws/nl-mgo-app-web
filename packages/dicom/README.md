# @minvws/mgo-dicom

This package contains utility functions for working with DICOM meta data [MGO][repo].

## Installation

```shell
npm i --save @minvws/mgo-dicom

# or

pnpm add @minvws/mgo-dicom
```

## Use

Fetch DICOMweb metadata (`application/dicom+json`), then build viewer-ready series data with render URLs:

```typescript
import { buildDicomViewerData } from '@minvws/mgo-dicom';

const studyInstanceUid = '1.2.840.113...';

const metadata = await fetch(`https://dicom.example.com/studies/${studyInstanceUid}/metadata`, {
    headers: { Accept: 'application/dicom+json' },
}).then((response) => response.json());

const series = buildDicomViewerData(metadata, {
    baseUrl: 'https://dicom.example.com',
});

series[0].instances[0].renderUrl;
// -> https://dicom.example.com/studies/.../instances/.../rendered
```

See the **[package source][source]** for more details

<hr>

_This package and its documentation are still under development._

[repo]: https://github.com/minvws/nl-mgo-app-web
[source]: https://github.com/minvws/nl-mgo-app-web/tree/main/packages/dicom
