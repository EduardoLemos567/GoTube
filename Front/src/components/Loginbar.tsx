import { useState } from 'react';
import image from '../assets/react.svg'
import styles from './Loginbar.module.css'
import UserDTO from '../dtos/UserDTO';
import { useApiServices } from '../providers/ApiServicesProvider';

export default function Loginbar() {
    const [isLogged, setIsLogged] = useState(false);
    const [currentUser, setCurrentUser] = useState<UserDTO>();
    const api = useApiServices();

    async function loginClicked() {
        const user = await api.users.login();
        setCurrentUser(user);
        setIsLogged(true);
    }

    return (
        <>
            <div id={styles.loginbar}>
                <button onClick={loginClicked}>
                    {isLogged ?
                        <>
                            <img src={image} />
                            {currentUser!.Name}
                        </>
                        : <>
                            Login
                        </>}
                </button>
            </div>
        </>
    );
}