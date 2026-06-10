import { isGroup, PositionedElement } from '../../../types/index.js';
import { PdfSchemaElement } from '../../../types/schema.js';

function schemaFromPositionedElement(element: PositionedElement): PdfSchemaElement | null {
    const schema = isGroup(element) ? element.backgroundSchema : element.schema;
    if (!schema) {
        return null;
    }

    return {
        ...schema,
        position: {
            x: element.x,
            y: element.y,
        },
        width: element.width,
        height: element.height,
    };
}

export function collectSchemas(positionedElements: PositionedElement[]): PdfSchemaElement[] {
    const schemas: PdfSchemaElement[] = [];

    for (const element of positionedElements) {
        const schema = schemaFromPositionedElement(element);
        if (schema) {
            schemas.push(schema);
        }

        if (isGroup(element)) {
            schemas.push(...collectSchemas(element.children));
        }
    }

    return schemas;
}
