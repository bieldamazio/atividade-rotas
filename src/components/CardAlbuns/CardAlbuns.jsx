import style from "./CardAlbuns.module.css"

const CardAlbuns = ({ nome, artista, ano, img, fonteFamily, className, descricao }) => {
    return (
        <div className={`${style.card} ${className}`}>
            <div className={style.imagemContainer}><img src={img} alt={nome} className={style.imagem} /></div>
            <div className={style.informacoes}>
                <h3 style={{ fontFamily: fonteFamily}} className={style.nome}>{nome}</h3>
                <p className={style.artista}>{artista}</p>
                <p className={style.ano}>{ano}</p>
                <p className={style.descricao}>{descricao}</p>
            </div>
        </div>
    )
}

export default CardAlbuns;