export function parseEndpointPath(
    endpointPath: string,
    pathParameters: Record<string, string> = {}
): string {
    let parsedPath = endpointPath.replace(/^\/+/, '');

    for (const [parameterName, parameterValue] of Object.entries(pathParameters)) {
        parsedPath = parsedPath.replaceAll(`{{${parameterName}}}`, parameterValue);
    }

    const [pathname, queryString] = parsedPath.split('?');

    return queryString ? `${pathname}?${new URLSearchParams(queryString).toString()}` : pathname;
}
