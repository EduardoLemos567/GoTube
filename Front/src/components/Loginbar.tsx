import logo from '../assets/react.svg'
import styles from './Loginbar.module.css'

export default function Loginbar() {
    return (
        <>
            <div id={styles.loginbar}>
                <button>Menu</button>
                <img src={logo} />
            </div>
        </>
    );
}