const MILLIMETERS_PER_INCH = 25.4;
const A4_DESIGN_PIXELS_PER_INCH = 72;

export function pxToMm(px: number): number {
    return px * (MILLIMETERS_PER_INCH / A4_DESIGN_PIXELS_PER_INCH);
}
