import closed_menu from '../images/closed_menu.png';
import logo from '../images/logo.png';
import profile from '../images/profile.png';
import styles from './Header.module.css';
const Header = () => {
    return(
        <header className={styles.header}>
            <div className={styles.container}>
                <div className={styles.logoContainer}>
                    <img src={logo} alt='logo' className={styles.logo}></img>
                    <span>Верный друг</span>
                </div>
                <div>
                    <input className={styles.placeholder} placeholder='Найти объявление'/>
                </div>
                <div className={styles.btnContainer}>
                    <button className={styles.createBtn}>Создайте объявление</button>
                    <button className={styles.btnImg}><img src = {profile} alt ='profile' className={styles.logo}></img></button>
                    <button className={styles.btnImg}><img src={closed_menu} alt='closed_menu' className={styles.logo}></img></button>
                </div>
            </div>

        </header>
    )
}

export default Header;