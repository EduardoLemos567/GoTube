import logo from '../assets/react.svg'
import styles from './Logobar.module.css'

export default function Logobar() {
    return (
        <>
            <div id={styles.logobar}>
                <button>Menu</button>
                <img src={logo} />
            </div>
        </>
    );
}