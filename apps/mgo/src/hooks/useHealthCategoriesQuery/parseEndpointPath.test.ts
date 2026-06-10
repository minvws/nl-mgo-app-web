import { expect, test } from 'vitest';

import { parseEndpointPath } from './parseEndpointPath';

test('strips leading slashes from endpoint path', () => {
    const result = parseEndpointPath('/Patient');

    expect(result).toBe('Patient');
});

test('replaces and encodes known path parameters', () => {
    const result = parseEndpointPath('/Observation?subject={{subject}}', {
        subject: 'patient/abc 123',
    });

    expect(result).toBe('Observation?subject=patient%2Fabc+123');
});

test('encodes unknown path parameters in the query string', () => {
    const result = parseEndpointPath('/Observation?subject={{subject}}', {});

    expect(result).toBe('Observation?subject=%7B%7Bsubject%7D%7D');
});

test('encodes static query parameters in endpoint path', () => {
    const result = parseEndpointPath(
        '/MedicationRequest?category=http://snomed.info/sct|16076005&_include=MedicationRequest:medication'
    );

    expect(result).toBe(
        'MedicationRequest?category=http%3A%2F%2Fsnomed.info%2Fsct%7C16076005&_include=MedicationRequest%3Amedication'
    );
});
