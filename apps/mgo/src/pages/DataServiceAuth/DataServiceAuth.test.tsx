import { faker } from '$test/faker';
import { render, screen } from '@testing-library/react';
import { beforeEach, expect, test, vi } from 'vitest';
import { DataServiceAuth } from './DataServiceAuth';
import { ValidatedDataServiceAuthCallbackParams } from './validateCallbackParams';

const hoisted = vi.hoisted(() => ({
    mockNavigate: vi.fn(),
    mockWarn: vi.fn(),
    mockError: vi.fn(),
    mockStartAuthRedirect: vi.fn(),
    mockGetUnauthenticatedDataServiceIds: vi.fn(() => [] as string[]),
    mockUpdateOrganizationDataServiceTokens: vi.fn(),
    mockUseCallbackParams: vi.fn(),
}));

vi.mock('$/hooks', () => ({
    useDataServiceAuth: () => ({
        startAuthRedirect: hoisted.mockStartAuthRedirect,
    }),
    useLogger: () => ({
        log: {
            warn: hoisted.mockWarn,
            error: hoisted.mockError,
        },
    }),
}));

vi.mock('$/routing', () => ({
    useNavigate: () => hoisted.mockNavigate,
    Navigate: ({ to }: { readonly to: string }) => <div data-testid="navigate">{to}</div>,
}));

vi.mock('$/store', () => ({
    useStore: {
        use: {
            getUnauthenticatedDataServiceIds: () => hoisted.mockGetUnauthenticatedDataServiceIds,
            updateOrganizationDataServiceTokens: () =>
                hoisted.mockUpdateOrganizationDataServiceTokens,
        },
    },
}));

vi.mock('./useCallbackParams', () => ({
    useCallbackParams: () => hoisted.mockUseCallbackParams(),
}));

function createValidatedParams(): ValidatedDataServiceAuthCallbackParams {
    const dataServiceId = faker.string.numeric(2);
    return {
        organizationId: faker.string.uuid(),
        dataServiceId,
        accessToken: faker.string.alphanumeric(16),
        refreshToken: faker.string.alphanumeric(16),
        correlationId: faker.string.uuid(),
        scope: [dataServiceId],
    };
}

beforeEach(() => {
    vi.clearAllMocks();
});

test('renders root navigate and logs error when callback params are invalid', () => {
    const validationError = faker.lorem.sentence();
    hoisted.mockUseCallbackParams.mockReturnValue({
        validationError,
        validatedParams: undefined,
    });

    render(<DataServiceAuth />);

    expect(screen.getByTestId('navigate')).toHaveTextContent('/');
    expect(hoisted.mockError).toHaveBeenCalledWith(validationError);
    expect(hoisted.mockUpdateOrganizationDataServiceTokens).not.toHaveBeenCalled();
    expect(hoisted.mockStartAuthRedirect).not.toHaveBeenCalled();
    expect(hoisted.mockNavigate).not.toHaveBeenCalled();
});

test('returns null when callback params are still unavailable', () => {
    hoisted.mockUseCallbackParams.mockReturnValue({
        validationError: undefined,
        validatedParams: undefined,
    });

    const { container } = render(<DataServiceAuth />);

    expect(container).toBeEmptyDOMElement();
    expect(hoisted.mockUpdateOrganizationDataServiceTokens).not.toHaveBeenCalled();
    expect(hoisted.mockStartAuthRedirect).not.toHaveBeenCalled();
    expect(hoisted.mockNavigate).not.toHaveBeenCalled();
});

test('starts auth redirect when an unauthenticated data service remains', () => {
    const validatedParams = createValidatedParams();
    const unauthenticatedDataServiceId = faker.string.numeric(2);

    hoisted.mockUseCallbackParams.mockReturnValue({
        validationError: undefined,
        validatedParams,
    });
    hoisted.mockGetUnauthenticatedDataServiceIds.mockReturnValue([unauthenticatedDataServiceId]);

    render(<DataServiceAuth />);

    expect(hoisted.mockUpdateOrganizationDataServiceTokens).toHaveBeenCalledWith(
        validatedParams.organizationId,
        validatedParams.scope,
        {
            accessToken: validatedParams.accessToken,
            refreshToken: validatedParams.refreshToken,
            correlationId: validatedParams.correlationId,
        }
    );
    expect(hoisted.mockWarn).toHaveBeenCalledWith(
        `Organization (${validatedParams.organizationId}) has unauthenticated data service (${unauthenticatedDataServiceId})`
    );
    expect(hoisted.mockStartAuthRedirect).toHaveBeenCalledWith({
        organizationId: validatedParams.organizationId,
        dataServiceId: unauthenticatedDataServiceId,
    });
    expect(hoisted.mockNavigate).not.toHaveBeenCalled();
});

test('navigates to organizations when all data services are authenticated', () => {
    const validatedParams = createValidatedParams();

    hoisted.mockUseCallbackParams.mockReturnValue({
        validationError: undefined,
        validatedParams,
    });
    hoisted.mockGetUnauthenticatedDataServiceIds.mockReturnValue([]);

    render(<DataServiceAuth />);

    expect(hoisted.mockUpdateOrganizationDataServiceTokens).toHaveBeenCalledWith(
        validatedParams.organizationId,
        validatedParams.scope,
        {
            accessToken: validatedParams.accessToken,
            refreshToken: validatedParams.refreshToken,
            correlationId: validatedParams.correlationId,
        }
    );
    expect(hoisted.mockStartAuthRedirect).not.toHaveBeenCalled();
    expect(hoisted.mockNavigate).toHaveBeenCalledWith('/zorgaanbieders', { replace: true });
});
