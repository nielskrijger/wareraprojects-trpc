export type ArticleInteractionByArticleInput = {
	articleId: string;
};

export type ArticleInteractionUser = {
	userId: string;
	createdAt: string;
};

export type ArticleInteractionCustomEndpoints = {
	"articleInteraction.getArticleLikers": {
		input: ArticleInteractionByArticleInput;
		output: ArticleInteractionUser[];
	};
	"articleInteraction.getArticleDislikers": {
		input: ArticleInteractionByArticleInput;
		output: ArticleInteractionUser[];
	};
	"articleInteraction.getArticleTippers": {
		input: ArticleInteractionByArticleInput;
		output: ArticleInteractionUser[];
	};
	"articleInteraction.getArticleGemTippers": {
		input: ArticleInteractionByArticleInput;
		output: ArticleInteractionUser[];
	};
};
