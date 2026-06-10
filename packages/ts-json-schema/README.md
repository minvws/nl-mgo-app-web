# @minvws/mgo-ts-json-schema

This package contains code to transform TypeScript types into a JSON Schema. It uses [`ts-json-schema-generator`] with added custom functionality for cleaning up the final schema.

## Notes

During schema generation, [`ts-json-schema-generator`] emits string literal unions as JSON Schema `enum` values. A post-process step (`widenStringLiteralUnionEnums`) then widens those multi-value string enums to plain `string`. Single-value `const` fields (for example `_type` discriminators) are left unchanged.

The final post-process step (`sortSchemaAlphabetically`) sorts `definitions` and every `properties` map A–Z (underscore before letters) for stable, diff-friendly output.

The schemas are consumed by Swift/Kotlin code generators. Strict enums can cause mobile clients to fail when they encounter values not listed in the schema (for example, new FHIR code values). Widening to `string` keeps clients compatible with unknown values.

The generated schema describes the **structure** of the data, not a closed validation set. TypeScript types in the source may still use strict unions for type-checking; the schema stays lenient on purpose.

See the **[package source][source]** for more details

<hr>

_This package and its documentation are still under development._

[repo]: https://github.com/minvws/nl-mgo-app-web
[source]: https://github.com/minvws/nl-mgo-app-web/tree/main/packages/ts-json-schema
[ts-json-schema-generator]: https://www.npmjs.com/package/ts-json-schema-generator
