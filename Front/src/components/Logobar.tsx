import { Link } from 'react-router-dom';
import image from '../assets/react.svg'
import styles from './Logobar.module.css'

export default function Logobar() {
    return (
        <>
            <div id={styles.logobar}>
                <button>☰</button>
                <img src={image} />
            </div>
        </>
    );
}