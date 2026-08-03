import { useState } from 'react';
import styles from './Sidebar.module.css'

export default function Sidebar() {
    const [closed, setClosed] = useState(false);

    return (
        <>
            <div id={styles.sidebar} className={closed ? styles.closed : ''}>
                <button className={styles.selected}>Início</button>
                <button>Shorts</button>
                <button>Inscrições</button>
                <button>Você</button>
            </div>
        </>
    );
}