const POINTS_PER_INCH = 72;
const A4_DESIGN_PIXELS_PER_INCH = 72;

export function pxToPt(px: number): number {
    return px * (POINTS_PER_INCH / A4_DESIGN_PIXELS_PER_INCH);
}
