export type ItemTradingGetItemTradingInput = {
	itemCode: string;
};

export type ItemTradingOrder = {
	_id: string;
	user: string;
	itemCode: string;
	quantity: number;
	price: number;
	offerAt: string;
	type: "buy" | "sell";
	__v: number;
};

export type ItemTradingValue = {
	valueAt: string;
	avgValue: number;
	totalValue: number;
	totalQuantity: number;
	transactionsCount: number;
};

export type ItemTrading = {
	_id: string;
	itemCode: string;
	minPrice: number;
	maxPrice: number;
	values: ItemTradingValue[];
	sellOrders: ItemTradingOrder[];
	buyOrders: ItemTradingOrder[];
	currentValue: number;
	__v: number;
};

export type ItemTradingCustomEndpoints = {
	"itemTrading.getItemTrading": {
		input: ItemTradingGetItemTradingInput;
		output: ItemTrading;
	};
};
