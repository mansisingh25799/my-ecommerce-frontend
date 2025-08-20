import { useState } from 'react';
import { useRouter } from "next/navigation";
import styles from './Navbar.module.css';
import { FaSearch } from "react-icons/fa";
import { FaTimes } from "react-icons/fa";


export default function SearchBar(){

    const [searchValue, setSearchValue] = useState("");
    const router = useRouter();

    const handleClear = () => {
        setSearchValue("");
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter" && searchValue.trim()) {
        router.push(`/category/${encodeURIComponent(searchValue.trim().toLowerCase())}`);
        }
    };

    return(
        <div className={styles.searchContainer}>
            <FaSearch className={styles.searchIcon} />
            <input className={styles.search} type="text" placeholder="search for products, brands and more" value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)} onKeyDown={handleKeyDown}/>
            {searchValue && (
                <FaTimes className={styles.clearIcon} onClick={handleClear} />
            )}

        </div>

        
    );
}