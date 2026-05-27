import styles from "./CardArtistas.module.css"

const Card = ({className, titulo, img, descricao, fonteFamily, alt}) => {
    return (
            <div className={`${styles.cardContainer} ${className}`}>
                <h2 style={{fontFamily: fonteFamily}} className={styles.cardTitulo}>{titulo}</h2>
                <p className={styles.cardDescricao}>{descricao}</p>
                <img src={img} alt={alt} className={styles.cardImg}/>
            </div>
    )
}

export default Card;