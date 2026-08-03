import styles from './Searchbar.module.css';
import image from '../assets/react.svg'
import MockUtils from '../services/MockUtils';
import { useState } from 'react';

export default function SearchBar() {
    const [searchValue, setSearchValue] = useState('');

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        setSearchValue(e.target.value);
    }

    async function handleSearch(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        await MockUtils.randDelay();
        alert(`searching ${searchValue}`);
    }

    return (
        <>
            <form id={styles.searchbar} onSubmit={handleSearch}>
                <input type="text" id="search" name="search" required onChange={handleChange} />
                <button type="submit"><img src={image} /></button>
            </form>
        </>
    );
}