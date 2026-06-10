// getActiveAuctions returns the same auction documents as the spec-generated
// mercenaryContractAuction.getPaginatedAuctions, so reuse that captured type
// instead of duplicating the 20-field shape.
import type { MercenaryContractAuctionListItem } from "../api/Responses";

export type MercenaryContractAuctionGetActiveAuctionsResponse = {
	items: MercenaryContractAuctionListItem[];
};

export type MercenaryContractAuctionCustomEndpoints = {
	"mercenaryContractAuction.getActiveAuctions": {
		output: MercenaryContractAuctionGetActiveAuctionsResponse;
	};
};
