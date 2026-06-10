type ItemFields = {
    itemId: string | undefined;
};

export type PartialArrayRoot = {
    items: Partial<ItemFields>[];
};
