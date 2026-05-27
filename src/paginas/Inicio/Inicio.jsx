import {Carrossel}  from "../../components/Carrossel/Carrossel"
import style from "./Inicio.module.css"
import Rodape from "../../components/Rodape/Rodape"


const Inicio = () => {
    return (
        <div>
            <h1 className={style.titulo}>Início</h1>
            <div className={style.noticias}>
                <h2 className={style.tituloNoticias}>Notícias</h2>
                <div className={style.carrossel}>
                    <Carrossel />
                </div>
            </div>

            <Rodape></Rodape>
        </div>
    )
}

export default Inicio