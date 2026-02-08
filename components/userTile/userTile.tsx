import FetchUsers from "@/actions/fetchUsers";
import styles from "./userTile.module.css";
const users = await FetchUsers();
export default function UserTile() {
    return (
        <div className={styles.container}>
          {users.map((user) => (
            <div  className={styles.user} key={user.id}><p>{user.name}</p><p>{user.perms}</p></div>
          ))}
        </div>
    )
}