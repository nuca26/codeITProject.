
import users from "@/data/users";
import styles from "./page.module.css";
import { notFound } from "next/navigation";

const Userpage= async function({ params }) {
  const { id } = await params; 

  const user = users.find((item) => item.id === Number(id));

  if (!user) {
    notFound();
  }

  return (
    <main className={styles.container}>
      <div className={styles.card}>
    

        <h1 className={styles.name}>
          {user.name} {user.surname}
        </h1>

        <p className={styles.profession}>
          {user.profession}
        </p>

        <div className={styles.info}>
          <p>
            <span>Age</span>
            {user.age}
          </p>

          <p>
            <span>Email</span>
            {user.email}
          </p>

          <p>
            <span>City</span>
            {user.city}
          </p>

          <p>
            <span>User ID</span>
            {user.id}
          </p>
        </div>
      </div>
    </main>
  );
} 
export default Userpage;
