import MenuLink from "../MenuLink/MenuLink";
import styles from "./Menu.module.css"

const Menu = () =>{

    return (
        <header>
            <nav className={styles.navegacao}>
                <div className={styles.logo}>
                    <img src="/src/assets/imagens/logo.png" alt="Logo" className={styles.imglogo}></img>
                    <p className={styles.logotexto}>MusiCloud</p>
                </div>
                <div className={styles.links}>
                    <MenuLink to='/'>
                        <i class="fa-regular fa-house"></i> Início
                    </MenuLink>
                    <MenuLink to='/albuns'>
                        Álbuns
                    </MenuLink>
                    <MenuLink to='/artistas'>
                        Artistas
                    </MenuLink>
                    <MenuLink to='/merch'>
                        Merch
                    </MenuLink>
                </div>
                <input type="text" name="pesquisa" id="pesquisa" placeholder="Pesquise aqui..." className={styles.pesquisa}/>
            </nav>
        </header>
    )
}

export default Menu;