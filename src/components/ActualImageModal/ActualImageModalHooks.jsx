import React, { useState, useMemo } from "react";
import css from "./ActualImageModal.module.css";

//? Бібліотека для модальних вікон: Yet Another React Lightbox
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

//? Додавання плагінів Yet Another React Lightbox
import Fullscreen from "yet-another-react-lightbox/plugins/fullscreen";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Download from "yet-another-react-lightbox/plugins/download";
import Slideshow from "yet-another-react-lightbox/plugins/slideshow";
import Counter from "yet-another-react-lightbox/plugins/counter";
import "yet-another-react-lightbox/plugins/counter.css";
import Captions from "yet-another-react-lightbox/plugins/captions";
import "yet-another-react-lightbox/plugins/captions.css";
import Share from "yet-another-react-lightbox/plugins/share";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import "yet-another-react-lightbox/plugins/thumbnails.css";


export function ActualImageModal({
  images,
  imagesFull,
  nameBrief,
  nameFull,
  description,
  templateImage
}) {
  //! Стан модального вікна
  const [open, setOpen] = useState(false);

  //! Індекс активного зображення
  const [index, setIndex] = useState(0);

  //! Відкриття Lightbox на на обраному зображенні
  const openLightbox = (i) => {
    setIndex(i);
    setOpen(true);
  };

  //! Закриття Lightbox
  const closeLightbox = () => {
    setOpen(false);
  };

  //! Перевіряємо, чи модель відсутня (true, якщо немає в наявності)
  const isOutOfStock = images[0] === templateImage;

  //! Формуємо масив зображень для Lightbox
  const slides = useMemo(() => {

    //! Якщо imagesFull порожній, використовуємо images
    const actualImagesFull =
      imagesFull.length === 0
        ? images
        : imagesFull;
    
    //! Якщо перше зображення є шаблонним, Lightbox не отримує зображень
    const actualImages =
      actualImagesFull[0] === templateImage
        ? []
        : actualImagesFull;

    return actualImages.map((src) => ({
      src,
      title: nameFull,
      description: description,
      //? Для плагіна Share
      // share: {
      //   url: src,
      //   title: nameBrief
      // },
      //! Приклад ретинізації зображень
      // srcSet: [
      //   { src: "/image1x320.jpg", width: 320, height: 213 },
      //   { src: "/image1x640.jpg", width: 640, height: 427 },
      //   { src: "/image1x1200.jpg", width: 1200, height: 800 },
      //   { src: "/image1x2048.jpg", width: 2048, height: 1365 },
      //   { src: "/image1x3840.jpg", width: 3840, height: 2560 },
      // ],
    }));

  }, [images, imagesFull, templateImage, nameFull, description]);


  return (
    <div className={css.actualImageBox}>
      {/*//! Галерея (блок зображень)*/}
      {images.map((img, i) => (
        <img
          key={i}
          src={img}
          alt={nameBrief}
          //! Якщо немає в наявності
          className={
            isOutOfStock
              ? `${css.actualImage} ${css.outOfStock}`
              : css.actualImage
          }
          //! Відкриваємо Lightbox тільки за наявності моделі
          onClick={
            isOutOfStock
              ? undefined
              : () => openLightbox(i)
          }
        />
      ))}

      {/*//! Lightbox */}
      <Lightbox
        open={open}
        close={closeLightbox}
        slides={slides}
        index={index}
        //? Налаштування лічильника
        counter={{
          container: {
            style: {
              top: "6vh",
              bottom: "unset",
              left: "4vw",
              fontSize: "1.25em",
              fontWeight: 900,
              color: "red",
            }
          }
        }}
        //? Налаштування підписів
        captions={{
          showToggle: true,
          descriptionTextAlign: "center",
          descriptionMaxLines: 3
        }}
        //? Налаштування мініатюр
        thumbnails={{
          position: "bottom",
          width: 120,
          height: 80,
          border: 1,
          borderRadius: 4,
          padding: 4,
          gap: 16,
          imageFit: "contain",
          vignette: true,
          hidden: false,
          showToggle: true
        }}
        //? Підключення плагінів
        plugins={[
          Fullscreen,
          Zoom,
          Download,
          Slideshow,
          Counter,
          Captions,
          Thumbnails
        ]}
      />
    </div>
  );
};
