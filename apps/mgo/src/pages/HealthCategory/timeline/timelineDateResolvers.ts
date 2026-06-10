import {
    type MgoResource,
    type MgoResourceWithProfile,
    iheMhdMinimalDocumentReference,
    r4BbsDocumentReference,
} from '@minvws/mgo-hcim';

export type TimelineDateValue = Date | string | undefined;
export type TimelineDateResolver<P extends MgoResource['profile']> = (
    resource: MgoResourceWithProfile<P>
) => TimelineDateValue;

export type TimelineDateResolverMap = {
    [P in MgoResource['profile']]?: TimelineDateResolver<P>;
};

/* v8 ignore start - typecheck should be enough for the resolvers */
export const timelineDateResolvers: TimelineDateResolverMap = {
    [iheMhdMinimalDocumentReference.profile]: (resource) => resource.indexed?.value,
    [r4BbsDocumentReference.profile]: (resource) => resource.date?.value,
};
/* v8 ignore stop */
