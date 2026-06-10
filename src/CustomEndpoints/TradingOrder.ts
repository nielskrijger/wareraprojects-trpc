export type TradingOrderGetPublicOrdersByOwnerInput = {
	countryId: string;
};

export type PublicTradingOrder = {
	_id: string;
	user: string;
	country: string;
	itemCode: string;
	quantity: number;
	price: number;
	offerAt: string;
	type: "buy" | "sell";
	__v: number;
};

export type TradingOrderGetPublicOrdersByOwnerResponse = {
	buyOrders: PublicTradingOrder[];
	sellOrders: PublicTradingOrder[];
	allOrders: PublicTradingOrder[];
	totalBuyMoneyInvested: number;
	totalSellQuantities: Record<string, number>;
};

export type TradingOrderGetTopOrdersPerItemCodeInput = {
	itemCodes: string[];
};

export type TopTradingOrder = {
	_id: string;
	user: string;
	itemCode: string;
	quantity: number;
	price: number;
	offerAt: string;
	type: "buy" | "sell";
	__v: number;
};

export type TopTradingOrders = {
	buyOrders: TopTradingOrder[];
	sellOrders: TopTradingOrder[];
};

export type TradingOrderGetTopOrdersPerItemCodeResponse = Record<string, TopTradingOrders>;

export type TradingOrderCustomEndpoints = {
	"tradingOrder.getPublicOrdersByOwner": {
		input: TradingOrderGetPublicOrdersByOwnerInput;
		output: TradingOrderGetPublicOrdersByOwnerResponse;
	};
	"tradingOrder.getTopOrdersPerItemCode": {
		input: TradingOrderGetTopOrdersPerItemCodeInput;
		output: TradingOrderGetTopOrdersPerItemCodeResponse;
	};
};
