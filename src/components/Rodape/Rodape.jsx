import style from './Rodape.module.css'

const Rodape = () => {
    return (
        <div className={style.footerContainer}>
            <footer className={style.footer}>Site desenvolvido pelo aluno Gabriel de Almeida Damazio - SENAI - 2026</footer>
            <a href="https://github.com/bieldamazio" className={style.link}>Github</a>
        </div>
    )
}

export default Rodape