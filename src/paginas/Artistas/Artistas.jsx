import Card from "../../components/CardArtistas/CardArtistas"
import styles from "./Artistas.module.css"
import cardStyles from "../../components/CardArtistas/CardArtistas.module.css"
import Rodape from "../../components/Rodape/Rodape"

const Artistas = () => {
    return (
        <div>
            <div className={styles.cardsContainer}>
                <Card
                    className={cardStyles.cardTs}
                    titulo="Taylor Swift"
                    img="/src/assets/imagens/ts.png"
                    descricao="Taylor Alison Swift é uma cantora, compositora, instrumentista, produtora musical e atriz nascida em Reading, Pensilvânia, Estados Unidos. Nasceu a 13 de dezembro de 1989, filha de Scott Swift, corretor da bolsa de valores, e Andrea Swift, dona de casa, e tem um irmão mais novo, Austin Swift."
                    fonteFamily="var(--fonte-taylor)"
                    alt="Taylor Swift" />
                <Card
                    className={cardStyles.cardLdr}
                    titulo="LANA DEL REY"
                    img="/src/assets/imagens/ldr.png"
                    descricao="Lana Del Rey (nascida em 21 de junho de 1985, Manhattan, Nova York , EUA) é uma cantora e compositora americana conhecida por combinar temas musicais glamorosamente melancólicos com elementos clássicos da música americana e um estilo visual nostálgico e cinematográfico. As canções de Del Rey geralmente se concentram em experiências melancólicas com as quais o público se identifica, envoltas em uma colagem cultural da era de ouro de Hollywood ."
                    fonteFamily="var(--fonte-lana)"
                    alt="Lana Del Rey" />
                <Card
                    className={cardStyles.cardSc}
                    titulo="Sabrina Carpenter"
                    img="/src/assets/imagens/sc.png"
                    descricao="Sabrina Carpenter é uma cantora, compositora e atriz americana, nascida em 11 de maio de 1999 em Lees Summit, Missouri. Ela é conhecida por seu trabalho na música pop e em produções televisivas, destacando-se tanto como artista quanto como atriz jovem."
                    fonteFamily="var(--fonte-sabrina)"
                    alt="Sabrina Carpenter" />
                <Card
                    className={cardStyles.cardCr}
                    titulo="Chappell Roan"
                    img="/src/assets/imagens/cr.png"
                    descricao="Chappell Roan, nome artístico de Kayleigh Rose Amstutz, é uma cantora e compositora norte-americana de 28 anos. Nascida no Missouri, ela mistura synth-pop oitentista com uma estética visual profundamente inspirada em drag queens. Seu som é famoso por letras teatrais, ousadas e referências à cultura queer."
                    fonteFamily="var(--fonte-chappel)"
                    alt="Chappell Roan" />
            </div>
            
            <Rodape></Rodape>
        </div>
    )
}

export default Artistas