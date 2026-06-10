export type MuGetReputationBuyStatusInput = {
	muId: string;
};

export type MuReputationBuyStatus = {
	canBuy: boolean;
	cost: number;
	amount: number;
	currentReputation: number;
};

export type MuCustomEndpoints = {
	"mu.getReputationBuyStatus": {
		input: MuGetReputationBuyStatusInput;
		output: MuReputationBuyStatus;
	};
};
