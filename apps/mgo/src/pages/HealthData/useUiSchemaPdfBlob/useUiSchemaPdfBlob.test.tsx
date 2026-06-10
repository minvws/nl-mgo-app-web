import { TestAppProviders } from '$test/helpers';
import { renderHook } from '@testing-library/react';
import { beforeEach, expect, test, vi } from 'vitest';
import { useUiSchemaPdfBlob } from './useUiSchemaPdfBlob';

const mockCreateUiSchemaPdf = vi.fn().mockResolvedValue(new Uint8Array([1, 2, 3]));

vi.mock('@minvws/mgo-hcim-pdf', () => ({
    createUiSchemaPdf: mockCreateUiSchemaPdf,
}));

beforeEach(() => {
    vi.clearAllMocks();
});

test('createUiSchemaPdfBlob generates PDF', async () => {
    const schema = { label: 'Schema', children: [] };

    const { result } = renderHook(() => useUiSchemaPdfBlob(), {
        wrapper: (props) => <TestAppProviders {...props} />,
    });

    const blob = await result.current.createUiSchemaPdfBlob({ schema });

    expect(blob).toBeInstanceOf(Blob);
    expect(mockCreateUiSchemaPdf).toHaveBeenCalledWith(expect.objectContaining({ schema }));
});
