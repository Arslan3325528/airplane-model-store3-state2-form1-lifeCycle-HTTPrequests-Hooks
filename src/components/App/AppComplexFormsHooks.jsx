import React from "react";
import { Modal } from '@/components/Modal/Modal.jsx';
import { ColorBoxLifeCycleHooksUseLocalStorage } from '@/components/ColorBoxLifeCycle/ColorBoxLifeCycleHooksUseLocalStorage.jsx';
import { useToggle } from '@/hooks/useToggle.js'; //! кастомний хук


const colorBoxOptions = [
  { label: 'red', color: '#ff0000' },
  { label: 'orange', color: '#ffa500' },
  { label: 'yellow', color: '#ffff00' },
  { label: 'green', color: '#008000' },
  { label: 'lightblue', color: '#add8e6' },
  { label: 'blue', color: '#3131ff' },
  { label: 'violet', color: '#ee82ee' },
];


export function AppComplexFormsHooks() {
  //! 1. Використання кастомного хука useToggle
  console.log("🔄useToggle():", useToggle());
  const {
    isOpen,
    open,
    close,
    toggle
  } = useToggle();

  //! 2. Контроль відкриття/закриття модального вікна
  console.log("----------------------------------------------");
  console.log("❇️Контроль відкриття/закриття модального вікна:", isOpen);
  console.log("______________________________________________");


  return (
    <>
      {/*//! Кнопка відкриття модалки */}
      <button
        type="button"
        // onClick={open}
        //* або
        onClick={toggle}
      >
        Відкрити модалку AppComplexFormsHooks
      </button>

      {/*//! Модалка з кнопкою закриття модалки */}
      {isOpen &&
        <Modal
          // onClose={close}
          //* або
          onClose={toggle}
        >
          <h1>
            Це контент модалки як children AppComplexFormsHooks
          </h1>
          <p>
            Lorem, ipsum dolor sit amet consectetur
            adipisicing elit. Omnis consequatur
            commodi ad totam doloremque nulla
            accusantium maiores eum deserunt
            ullam maxime architecto, iure voluptatum,
            ipsum laudantium recusandae reprehenderit
            corrupti. Molestias?
          </p>
          <button
            type="button"
            // onClick={close}
            //* або
            onClick={toggle}
          >
            Закрити модалку
          </button>
        </Modal>
      }

      {/*//! Color Boxes */}
      <ColorBoxLifeCycleHooksUseLocalStorage colorBoxes={colorBoxOptions} />
    </>
  );
};
