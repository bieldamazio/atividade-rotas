import style from './CardMerch.module.css'

const CardMerch = ({ nome, artista, descricao, preco, img, fonteFamily, fontSize }) => {
    return (
        <div className={style.card}>
            <div className={style.imagemContainer}><img src={img} alt={nome} className={style.imagem} /></div>
            <div className={style.informacoes}>
                <h3 style={{ fontFamily: fonteFamily, fontSize: fontSize }} className={style.nome}>{nome}</h3>
                <p className={style.artista}>{artista}</p>
                <p className={style.descricao}>{descricao}</p>
                <p className={style.preco}>R$ {preco}</p>
            </div>
            <button className={style.botaoSacola}>Adicionar a sacola</button>
        </div>
    )
}

export default CardMerch;