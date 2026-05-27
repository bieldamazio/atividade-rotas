import style from "./Albuns.module.css"
import CardAlbuns from "../../components/CardAlbuns/CardAlbuns"
import styleCard from "../../components/CardAlbuns/CardAlbuns.module.css"
import Rodape from "../../components/Rodape/Rodape"


const Albuns = () => {
    return (
        <div>
            <h1 className={style.titulo}>Álbuns</h1>
            <div className={style.albunsContainer}>
                <CardAlbuns 
                    nome="Norman Fucking Rockwell!" 
                    artista="Lana del Rey" 
                    ano="2019" 
                    img="/src/assets/imagens/nfr.png" 
                    fonteFamily="var(--fonte-lana)"
                    className={styleCard.nfr}
                    descricao="Norman Fucking Rockwell! é o sexto álbum de estúdio da cantora e compositora norte-americana Lana Del Rey, lançado em 30 de agosto de 2019 pelas gravadoras Interscope e Polydor.">
                </CardAlbuns>
                
                <CardAlbuns 
                    nome="1989 D.L.X" 
                    artista="Taylor Swift" 
                    ano="2015" 
                    img="/src/assets/imagens/1989.png" 
                    fonteFamily="var(--fonte-taylor)" 
                    className={styleCard.nen}
                    descricao="1989 D.L.X é o sétimo álbum de estúdio da cantora e compositora norte-americana Taylor Swift, lançado em 27 de novembro de 2015 pelas gravadoras Big Machine e Republic.">
                </CardAlbuns>
                
                <CardAlbuns 
                    nome="The Rise and Fall of a Midwest Princess" 
                    artista="Chappell Roan" 
                    ano="2023" 
                    img="/src/assets/imagens/trafoamp.png" 
                    fonteFamily="var(--fonte-chappel)" 
                    className={styleCard.trafoamp}
                    descricao=" The Rise and Fall of a Midwest Princess, o aclamado álbum de estreia da cantora pop norte-americana Chappell Roan, lançado em setembro de 2023.">
                </CardAlbuns>    
                
                <CardAlbuns 
                    nome="Short and Sweet" 
                    artista="Sabrina Carpenter" 
                    ano="2024" 
                    img="/src/assets/imagens/sns.png" 
                    fonteFamily="var(--fonte-sabrina)" 
                    className={styleCard.sns}
                    descricao="Short n' Sweet é o sexto álbum de estúdio da artista musical norte-americana Sabrina Carpenter, lançado em 23 de agosto de 2024, através da Island Records. ">
                </CardAlbuns>
                
                <CardAlbuns 
                    nome="Lust for Life" 
                    artista="Lana del Rey" 
                    ano="2017" 
                    img="/src/assets/imagens/lfl.png" 
                    fonteFamily="var(--fonte-lana)" 
                    className={styleCard.lfl}
                    descricao="Lust for Life é o quinto álbum de estúdio gravado pela cantora e compositora americana Lana Del Rey, seu lançamento mundial ocorreu em 21 de julho de 2017.">
                </CardAlbuns>
                
                <CardAlbuns 
                    nome="Ultraviolence" 
                    artista="Lana del Rey" 
                    ano="2014" 
                    img="/src/assets/imagens/uv.png" 
                    fonteFamily="var(--fonte-lana)" 
                    className={styleCard.uv}
                    descricao="Ultraviolence é o quarto álbum de estúdio da cantora e compositora americana Lana Del Rey, lançado em 22 de junho de 2014.">
                </CardAlbuns>    
            </div>
            <Rodape></Rodape>
        </div>
    )
}

export default Albuns