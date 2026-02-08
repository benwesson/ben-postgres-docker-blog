import Link from "next/link";
import styles from "./navbar.module.css";
export default function Navbar() {
	return (
		<nav>
			<div className={styles.container}>
				<Link href="/">Home</Link>
				<Link href="/post">Post</Link>
				<Link href="/login">Login</Link>
			</div>
		</nav>
	);
}