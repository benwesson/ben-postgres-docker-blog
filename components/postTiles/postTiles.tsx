import FetchPosts from "@/actions/fetchPosts";
import styles from "./postTiles.module.css";
export default async function PostTiles() {
    const posts = await FetchPosts();
    return (
        <div className={styles.container}>
            {posts.map((post) => (
            <div className={styles.post} key={post.id}><p>{post.title}</p><p>{post.content}</p></div>
            ))}
        </div> 
    )
}
