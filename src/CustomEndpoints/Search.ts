export type SearchUsersInput = {
	searchText: string;
};

export type SearchCustomEndpoints = {
	"search.searchUsers": {
		input: SearchUsersInput;
		output: string[];
	};
};
