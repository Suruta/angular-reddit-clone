export interface PostModel {
	postId: number;
	postName: string;
	url: string;
	description: string;
	voteCount: number;
	userId: number;
	username: string;
	createdDate: Date;
	subredditId: number;
	subredditName: string;
	downVote: boolean;
	upVote: boolean;
}