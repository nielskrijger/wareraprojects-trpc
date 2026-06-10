export type {
	PartyCustomEndpoints,
	PartyEthics,
	PartyGetByIdInput,
	PartyGetByIdResponse,
	PartyGetManyPaginatedInput,
	PartyGetManyPaginatedResponse
} from "./Party";

export type {
	CompanyCustomEndpoints,
	CompanyGetProductionBonusInput,
	CompanyGetRecommendedRegionIdsByItemCodeInput,
	CompanyProductionBonusResponse,
	RecommendedRegion,
	RecommendedRegions
} from "./Company";

export type {
	DonationCustomEndpoints,
	DonationGetManyPaginatedInput,
	DonationGetManyPaginatedResponse,
	DonationGetTotalDonationsInput,
	DonationGetTotalDonationsResponse,
	DonationListItem
} from "./Donation";

export type {
	ElectionCandidate,
	ElectionCustomEndpoints,
	ElectionGetElectionInput,
	ElectionGetElectionsInput,
	ElectionGetElectionsResponse,
	ElectionListItem
} from "./Election";

export type {
	GameStatCustomEndpoints,
	GameStatGetEquipmentAvgByCodeInput
} from "./GameStat";

export type {
	MuMemberCustomEndpoints,
	MuMemberGetByMuInput,
	MuMemberListItem
} from "./MuMember";

export type {
	PublicTradingOrder,
	TopTradingOrder,
	TopTradingOrders,
	TradingOrderCustomEndpoints,
	TradingOrderGetPublicOrdersByOwnerInput,
	TradingOrderGetPublicOrdersByOwnerResponse,
	TradingOrderGetTopOrdersPerItemCodeInput,
	TradingOrderGetTopOrdersPerItemCodeResponse
} from "./TradingOrder";

export type {
	WorkCustomEndpoints,
	WorkGetStatsByCompanyInput,
	WorkGetStatsByUserIdInput,
	WorkGetStatsByWorkerAndCompanyInput,
	WorkGetStatsByWorkerInput,
	WorkStatsItem
} from "./Work";

export type {
	WorkOfferCustomEndpoints,
	WorkOfferGetWageStatsInput,
	WorkOfferGetWageStatsResponse,
	WorkOfferWageRange,
	WorkOfferWageStatsOffer
} from "./WorkOffer";

export type {
	Tournament,
	TournamentCustomEndpoints,
	TournamentGetByIdInput,
	TournamentGetLastTournamentResponse,
	TournamentGetManyPaginatedInput,
	TournamentGetManyPaginatedResponse,
	TournamentTeamGetByIdInput,
	TournamentTeamGetByTournamentIdInput,
	TournamentTeam,
	TournamentMatch,
	TournamentRound,
	TournamentRegistered
} from "./Tournament";

export type {
	ArticleInteractionByArticleInput,
	ArticleInteractionCustomEndpoints,
	ArticleInteractionUser
} from "./ArticleInteraction";

export type {
	CountryCustomEndpoints,
	CountryDefensivePact,
	CountryDiplomacy,
	CountryDiplomacyGetByCountryInput,
	CountryGetUnrestDataInput,
	CountrySwornEnemy,
	CountryUnrestData
} from "./Country";

export type { GameConfigCustomEndpoints } from "./GameConfig";

export type {
	GiveawayCustomEndpoints,
	GiveawayGetManyPaginatedInput,
	GiveawayGetManyPaginatedResponse,
	GiveawayListItem
} from "./Giveaway";

export type {
	ItemTrading,
	ItemTradingCustomEndpoints,
	ItemTradingGetItemTradingInput,
	ItemTradingOrder,
	ItemTradingValue
} from "./ItemTrading";

export type {
	MercenaryContractAuctionCustomEndpoints,
	MercenaryContractAuctionGetActiveAuctionsResponse
} from "./MercenaryContractAuction";

export type {
	MuCustomEndpoints,
	MuGetReputationBuyStatusInput,
	MuReputationBuyStatus
} from "./Mu";

export type {
	SanctionCustomEndpoints,
	SanctionData,
	SanctionGetPaginatedInput,
	SanctionGetPaginatedResponse,
	SanctionListItem
} from "./Sanction";

export type { SearchCustomEndpoints, SearchUsersInput } from "./Search";

export type {
	ShopCustomEndpoints,
	ShopGift,
	ShopSubscribedUser,
	ShopTopGiftGiver
} from "./Shop";

export type {
	War,
	WarCustomEndpoints,
	WarGetByIdInput,
	WarSide
} from "./War";

import type { ArticleInteractionCustomEndpoints } from "./ArticleInteraction";
import type { CompanyCustomEndpoints } from "./Company";
import type { CountryCustomEndpoints } from "./Country";
import type { GameConfigCustomEndpoints } from "./GameConfig";
import type { GiveawayCustomEndpoints } from "./Giveaway";
import type { ItemTradingCustomEndpoints } from "./ItemTrading";
import type { MercenaryContractAuctionCustomEndpoints } from "./MercenaryContractAuction";
import type { MuCustomEndpoints } from "./Mu";
import type { SanctionCustomEndpoints } from "./Sanction";
import type { SearchCustomEndpoints } from "./Search";
import type { ShopCustomEndpoints } from "./Shop";
import type { WarCustomEndpoints } from "./War";
import type { DonationCustomEndpoints } from "./Donation";
import type { ElectionCustomEndpoints } from "./Election";
import type { GameStatCustomEndpoints } from "./GameStat";
import type { MuMemberCustomEndpoints } from "./MuMember";
import type { PartyCustomEndpoints } from "./Party";
import type { TradingOrderCustomEndpoints } from "./TradingOrder";
import type { WorkCustomEndpoints } from "./Work";
import type { WorkOfferCustomEndpoints } from "./WorkOffer";
import type { TournamentCustomEndpoints } from "./Tournament";

export type WarEraCustomEndpoints =
	PartyCustomEndpoints
	& CompanyCustomEndpoints
	& DonationCustomEndpoints
	& ElectionCustomEndpoints
	& GameStatCustomEndpoints
	& MuMemberCustomEndpoints
	& TradingOrderCustomEndpoints
	& WorkCustomEndpoints
	& WorkOfferCustomEndpoints
	& TournamentCustomEndpoints
	& ArticleInteractionCustomEndpoints
	& CountryCustomEndpoints
	& GameConfigCustomEndpoints
	& GiveawayCustomEndpoints
	& ItemTradingCustomEndpoints
	& MercenaryContractAuctionCustomEndpoints
	& MuCustomEndpoints
	& SanctionCustomEndpoints
	& SearchCustomEndpoints
	& ShopCustomEndpoints
	& WarCustomEndpoints;
