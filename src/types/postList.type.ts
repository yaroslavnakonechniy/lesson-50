import type { PostData } from "./posts.type";

export interface IPostList {
  posts: PostData[];
  searchId: string;
  onSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}
