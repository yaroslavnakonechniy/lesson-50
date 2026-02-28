import { memo } from "react"
import type { IPostList } from "../../types/postList.type"

export const PostList = memo(({ posts, searchId, onSearchChange }: IPostList) => {
    console.log("PostList rendered");
    
    return(
        <>
            <h3>UseMemo, filtered posts by userId (1,2,...,10)</h3>

            <input 
                type="text"
                placeholder="Input userId"
                value={searchId}
                onChange={onSearchChange}
                 />

            <ul>
                {
                    posts.map((post: any) => (
                        <li key={post.id}>
                            <p>{post.title}</p>
                        </li>
                    ))
                }
            </ul>
        </>
    )
});
