import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import styles from './Carrossel.module.css';

export const Carrossel = () => {
  const totalImagens = 5;
  const imagens = Array.from({ length: totalImagens }, (_, index) => index + 1);

  return (
    <div className={styles.carrossel}>
      <Swiper
        modules={[Navigation, Pagination]} 
        spaceBetween={20}                   
        slidesPerView={3}                  
        navigation={true}                  
        pagination={{ clickable: true }}  
        loop={true}                        
        className={styles.mySwiper}
      >
        {imagens.map((numero) => (
          <SwiperSlide key={numero}>
            <img 
              className="d-block w-100" 
              src={`/src/assets/imagens/${numero}.png`} 
              alt={`Notícia ${numero}`}
              style={{ width: '100%', display: 'block' }}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};