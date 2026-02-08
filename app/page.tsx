// import FetchUsers from "@/actions/fetchUsers";
// import FetchPosts from "@/actions/fetchPosts";
import UserTile from "@/components/userTile/userTile";
import PostTiles from "@/components/postTiles/postTiles";
import home from "./home.module.css";
export default async function Home() {

  
  return (
      <main className={home.container}>
        <UserTile />
        <PostTiles />
      </main>
  );
}
