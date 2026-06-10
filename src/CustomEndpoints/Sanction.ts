export type SanctionGetPaginatedInput = {
	limit?: number;
	cursor?: string;
};

export type SanctionData = {
	type: string;
	reason: string;
	banDurationInDays?: number;
	unbannedAt?: string;
};

export type SanctionListItem = {
	_id: string;
	targetUser: string;
	data: SanctionData;
	createdAt: string;
	updatedAt: string;
	__v: number;
};

export type SanctionGetPaginatedResponse = {
	items: SanctionListItem[];
	nextCursor?: string;
};

export type SanctionCustomEndpoints = {
	"sanction.getPaginated": {
		input: SanctionGetPaginatedInput;
		output: SanctionGetPaginatedResponse;
	};
};
