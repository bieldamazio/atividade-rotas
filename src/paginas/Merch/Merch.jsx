import style from './Merch.module.css'
import CardMerch from '../../components/CardMerch/CardMerch';
import Rodape from "../../components/Rodape/Rodape"


const Merch = () => {
    return (
        <div>
            <div className={style.merchContainer}>
                <div>
                    <div className={style.merchHeader}>
                        <h1>Merch</h1>
                        <button><i class="fa-solid fa-bag-shopping"></i></button>
                    </div>
                    <h2>Produtos oficiais de seus artistas favoritos</h2>
                </div>

                <div className={style.merchVitrine}>
                    <CardMerch 
                        nome="Cardigan Red - (Taylor's Version)"
                        artista="Taylor Swift"
                        preco="749,90"
                        img="/src/assets/imagens/cardigan-red.png"
                        fontSize="1.25rem"
                        fonteFamily="var(--fonte-taylor)"
                    />

                    <CardMerch 
                        nome="The 'Cardigan'"
                        artista="Taylor Swift"
                        preco="849,90"
                        img="/src/assets/imagens/the-cardigan.png"
                        fonteFamily="var(--fonte-taylor)"
                        fontSize="1.25rem"
                    />

                    <CardMerch 
                        nome="'Blue Banisters' (2LP)"
                        artista="Lana del Rey"
                        preco="349,90"
                        img="/src/assets/imagens/bb-lana.png"
                        fonteFamily="var(--fonte-lana)"
                        fontSize="1.7rem"
                    />

                    <CardMerch 
                        nome="Fita Cassete - 'Did you know that there's a tunnel under Ocean Blvd'"
                        artista="Lana del Rey"
                        preco="149,90"
                        img="/src/assets/imagens/k7-lana.png"
                        fonteFamily="var(--fonte-lana)"
                        fontSize="1.7rem"
                    />

                    <CardMerch 
                        nome="' Man's Best Friend '"
                        artista="Sabrina Carpenter"
                        preco="349,90"
                        img="/src/assets/imagens/vinil-sc.png"
                        fonteFamily="var(--fonte-sabrina)"
                        fontSize="1.25rem"
                    />

                    <CardMerch 
                        nome="Funko Pop!"
                        artista="Sabrina Carpenter"
                        preco="449,90"
                        img="/src/assets/imagens/funko-sc.png"
                        fonteFamily="var(--fonte-sabrina)"
                        fontSize="1.25rem"
                    />

                    <CardMerch 
                        nome="' Expresso '"
                        artista="Sabrina Carpenter"
                        preco="649,90"
                        img="/src/assets/imagens/expressovinil.png"
                        fonteFamily="var(--fonte-sabrina)"
                        fontSize="1.25rem"
                    />

                    <CardMerch 
                        nome="'The Giver'"
                        artista="Chappel Roan"
                        preco="149,90"
                        img="/src/assets/imagens/thegiver-cr.png"
                        fonteFamily="var(--fonte-chappel)"
                        fontSize="1.25rem"
                    />
                </div>
            </div>

            <Rodape></Rodape>
        </div>
    )
}

export default Merch