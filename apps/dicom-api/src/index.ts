/* v8 ignore start */

import { buildDicomViewerData } from '@minvws/mgo-dicom';
import { createJsonApi } from '@minvws/mgo-utils';

export { buildDicomViewerData };

export const buildDicomViewerDataJson = createJsonApi(buildDicomViewerData);
