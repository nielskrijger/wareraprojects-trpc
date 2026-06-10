export type GiveawayGetManyPaginatedInput = {
	limit?: number;
	cursor?: string;
};

export type GiveawayListItem = {
	_id: string;
	prize: Record<string, number>;
	winnersQuantity: number;
	participants: string[];
	winners: string[];
	startAt: string;
	endAt: string;
	isActive: boolean;
	createdAt: string;
	updatedAt: string;
	__v: number;
};

export type GiveawayGetManyPaginatedResponse = {
	items: GiveawayListItem[];
	nextCursor?: string;
};

export type GiveawayCustomEndpoints = {
	"giveaway.getManyPaginated": {
		input: GiveawayGetManyPaginatedInput;
		output: GiveawayGetManyPaginatedResponse;
	};
};
