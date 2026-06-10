export type CountryGetUnrestDataInput = {
	countryId: string;
};

export type CountryUnrestData = {
	bar: number;
	barMax: number;
	lastContributionAt: string;
	isFull: boolean;
	isOnRevolutionCooldown: boolean;
};

export type CountryDiplomacyGetByCountryInput = {
	countryId: string;
};

export type CountrySwornEnemy = {
	enemy: string;
	bonusPercent: number;
	damagesDealt: number;
};

export type CountryDefensivePact = {
	partner: string;
	bonusPercent: number;
	damagesDealt: number;
};

export type CountryDiplomacy = {
	swornEnemy: CountrySwornEnemy | null;
	defensivePacts: CountryDefensivePact[];
};

export type CountryCustomEndpoints = {
	"country.getUnrestData": {
		input: CountryGetUnrestDataInput;
		output: CountryUnrestData;
	};
	"countryDiplomacy.getByCountry": {
		input: CountryDiplomacyGetByCountryInput;
		output: CountryDiplomacy;
	};
};
