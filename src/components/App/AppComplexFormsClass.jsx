import React, { Component } from "react";
import { Modal } from '@/components/Modal/Modal.jsx';
import { ColorBoxLifeCycleClass } from '@/components/ColorBoxLifeCycle/ColorBoxLifeCycleClass.jsx';


const colorBoxOptions = [
  { label: 'red', color: '#ff0000' },
  { label: 'orange', color: '#ffa500' },
  { label: 'yellow', color: '#ffff00' },
  { label: 'green', color: '#008000' },
  { label: 'lightblue', color: '#add8e6' },
  { label: 'blue', color: '#3131ff' },
  { label: 'violet', color: '#ee82ee' },
];


export class AppComplexFormsClass extends Component {
  state = {
    showModal: false, //! контроль відкриття/закриття модального вікна
  };

  //! Відкриття/закриття модального вікна
  toggleModal = () => {
    console.log("🌀toggleModal");
    this.setState(({ showModal }) => ({
      showModal: !showModal
    }));
  };


  render() {
    const {
      showModal, //! контроль відкриття/закриття модального вікна
    } = this.state;

    console.log("----------------------------------------------");
    console.log("❇️Контроль відкриття/закриття модального вікна:", showModal);
    console.log("______________________________________________");


    return (
      <>
        {/*//! Кнопка відкриття модалки */}
        <button
          type="button"
          onClick={this.toggleModal}
        >
          Відкрити модалку AppComplexFormsClass
        </button>
        
        {/*//! Модалка з кнопкою закриття модалки */}
        {showModal &&
          <Modal
            onClose={this.toggleModal}
          >
            <h1>Це контент модалки як children AppComplexFormsClass</h1>
            <p>Lorem, ipsum dolor sit amet consectetur
              adipisicing elit. Omnis consequatur
              commodi ad totam doloremque nulla
              accusantium maiores eum deserunt
              ullam maxime architecto, iure voluptatum,
              ipsum laudantium recusandae reprehenderit
              corrupti. Molestias?
            </p>
            <button
              type="button"
              onClick={this.toggleModal}
            >
              Закрити модалку
            </button>
          </Modal>}

        {/*//! Color Boxes */}
        <ColorBoxLifeCycleClass colorBoxes={colorBoxOptions} />
      </>
    );
  }
};
