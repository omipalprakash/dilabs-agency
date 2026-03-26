"use client"
import { useRef } from 'react';
import BannerV4Data from '@/assets/jsonData/BannerV4Data.json'
import SingleBannerV4 from './SingleBannerV4';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectFade, Keyboard, Navigation } from 'swiper/modules';
import { SwiperRef } from 'swiper/react';

const BannerV4 = () => {

    const SlideRef = useRef<SwiperRef | null>(null);

    const handleNext = () => {
        SlideRef.current?.swiper.slideNext();
    };

    const handlePrev = () => {
        SlideRef.current?.swiper.slidePrev();
    };

    return (
        <>
            <div className="banner-area bg-gray navigation-circle banner-style-four-area zoom-effect overflow-hidden text-light">
                <div className="banner-style-one-carousel">
                    <div className="swiper-wrappers">
                        <Swiper
                            ref={SlideRef}
                            modules={[Keyboard, Navigation, EffectFade]}
                            effect={'fade'}
                            slidesPerView={1}
                            loop={true}
                            keyboard={{
                                enabled: true,
                            }}
                            navigation={{
                                nextEl: ".swiper-button-next",
                                prevEl: ".swiper-button-prev"
                            }}
                            fadeEffect={{
                                crossFade: true
                            }}
                        >
                            {BannerV4Data.map(banner =>
                                <SwiperSlide key={banner.id}>
                                    <SingleBannerV4 banner={banner} />
                                </SwiperSlide>
                            )}
                        </Swiper>
                    </div>
                    <div className="swiper-button-prev" onClick={handlePrev}>
                    </div>
                    <div className="swiper-button-next" onClick={handleNext}>
                    </div>
                </div>
            </div>
        </>
    );
};

export default BannerV4;