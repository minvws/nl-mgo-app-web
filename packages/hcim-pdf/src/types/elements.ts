import type { Position, Size, Spacing } from './geometry.js';
import { BaseSchema, SchemaTypes } from './schema.js';

export interface BaseElementProps {
    margin: Spacing;
    padding: Spacing;
}

export type GroupLayout = 'stack' | 'row';
export type GroupAlignItems = 'top' | 'bottom';
export type GroupColumnWidth = number | 'fill';

export interface LeafElement<
    T extends string = string,
    TSchemaType extends SchemaTypes = SchemaTypes,
> extends BaseElementProps {
    kind: 'element';
    type: T;
    schema: BaseSchema<TSchemaType>;
}

export interface GroupElement<
    T extends string = string,
    TChild extends Element = Element,
> extends BaseElementProps {
    kind: 'element';
    type: T;
    layout: GroupLayout;
    alignItems?: GroupAlignItems;
    columnWidths?: GroupColumnWidth[];
    backgroundSchema?: BaseSchema<'rectangle'>;
    children: TChild[];
}

export type Element = LeafElement | GroupElement;

export interface PageBreakDirective {
    kind: 'directive';
    type: 'page-break';
}

export type Directive = PageBreakDirective;

export type MeasuredLeaf = LeafElement & Size;
export type MeasuredGroup<T extends string = string> = GroupElement<T, MeasuredElement> & Size;
export type MeasuredElement = MeasuredLeaf | MeasuredGroup;

export type PositionedLeaf = LeafElement & Position & Size;
export type PositionedGroup = GroupElement<string, PositionedElement> & Position & Size;
export type PositionedElement = PositionedLeaf | PositionedGroup;
