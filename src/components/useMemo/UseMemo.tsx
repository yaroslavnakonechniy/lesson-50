import axios from "axios";
import { useEffect, useMemo, useState, useCallback } from "react"
import type { PostData } from "../../types/posts.type";
import { PostList } from "./PostList";

const API_URL = 'https://jsonplaceholder.typicode.com';

export const UseMemo = () => {
    const [posts, setPosts] = useState<PostData[]>([]);
    const [searchId, setSearchId] = useState("");

    useEffect(() => {
        const fetchData = async() => {
            const response = await axios.get<PostData[]>(`${API_URL}/posts`);
            setPosts(response.data);
        }

        fetchData();

    }, []);

    const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;

        if (Number(value) <= 10) {
            setSearchId(value);
        } 

    }, []);

    const filteredPosts = useMemo(()=> {
        console.log('Filtering posts ...');

        return posts.filter((post) => {
            return post.userId === Number(searchId);
        })
    }, [posts, searchId]);

    return(
        <>
            <PostList searchId={searchId} onSearchChange={handleChange} posts={filteredPosts}/>
        </>
    )
}
