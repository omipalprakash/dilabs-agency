"use client";
import BrandV1Data from '@/assets/jsonData/BrandV1Data.json';
import SingleBrandV1 from './SingleBrandV1';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Keyboard, Autoplay } from 'swiper/modules';
import ReactPlayer from 'react-player';

const BrandV1 = () => {
    return (
        <>
            <div
                className="brand-area relative overflow-hidden bg-fixed"
                style={{ backgroundImage: "url(/assets/img/banner/5.jpg)" }}
            >
                <div className="video-bg-live">
                    <ReactPlayer
                        src="https://www.youtube.com/watch?v=zwUsFN__jtE"
                        width="100%"
                        height="100%"
                        muted
                        playing={true}
                        controls={false}
                    />
                </div>

                <div className="shadow dark-hard"></div>

                <div className="brand-style-one-info text-center">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-8 offset-lg-2">
                                <h2>
                                    Trusted by <br /> <strong>180K</strong> global brands
                                </h2>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="brand-style-one bg-gradient text-light">
                    <div className="container-fill">
                        <div className="row">
                            <div className="col-lg-12">
                                <div className="brand-carousel">
                                    <div className="swiper-wrappers">
                                        <Swiper
                                            modules={[Keyboard, Autoplay]}
                                            slidesPerView={1}
                                            spaceBetween={25}
                                            autoplay={{
                                                delay: 0,
                                                stopOnLastSlide: false,
                                                disableOnInteraction: false,
                                            }}
                                            speed={4000}
                                            loop={true}
                                            grabCursor={true}
                                            mousewheel={true}
                                            keyboard={{
                                                enabled: true,
                                            }}
                                            breakpoints={{
                                                450: { slidesPerView: 2 },
                                                768: { slidesPerView: 3 },
                                                992: { slidesPerView: 4 },
                                            }}
                                        >
                                            {BrandV1Data.map((brand) => (
                                                <SwiperSlide key={brand.id}>
                                                    <SingleBrandV1 brand={brand} />
                                                </SwiperSlide>
                                            ))}
                                        </Swiper>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default BrandV1;
