import { useState } from "react";
import { useUserData } from "../context/UserDataContext";
import { Link } from "react-router-dom";
import { FaPlus, FaTrash } from "react-icons/fa";
import styles from "./ListsPage.module.css";

const ListsPage = () => {
  const { customLists, createNewList, removeList } = useUserData();
  const [newListName, setNewListName] = useState("");

  const handleCreate = (e) => {
    e.preventDefault();
    if (!newListName.trim()) return;
    createNewList(newListName);
    setNewListName("");
  };

  return (
    <div className={styles.container}>
      <h1>My Custom Lists</h1>

      <form onSubmit={handleCreate} className={styles.createForm}>
        <input
          value={newListName}
          onChange={(e) => setNewListName(e.target.value)}
          placeholder="Enter list name (e.g. Best Sci-Fi)"
        />
        <button type="submit">
          <FaPlus /> Create List
        </button>
      </form>

      <div className={styles.listGrid}>
        {customLists.map((list) => (
          <div key={list.id} className={styles.listCard}>
            <Link to={`/list/${list.id}`} className={styles.listLink}>
              <h3>{list.name}</h3>
              <p>{list.movies.length} movies</p>
            </Link>
            <button
              onClick={() => removeList(list.id)}
              className={styles.deleteBtn}
            >
              <FaTrash />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ListsPage;
