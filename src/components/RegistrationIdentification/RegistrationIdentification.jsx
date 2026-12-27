import { Loader } from '@/components/Loader/Loader.jsx'; //! Loader "Пикачу біжить"

// import defaultImage from "./default.png" //! Дефолтне зображення
// import defaultImage from "./defaultPikachu1.jpg" //! Дефолтне зображення
import defaultImage from "./defaultDragon.png" //! Дефолтне зображення

import css from "./RegistrationIdentification.module.css";


//? Підняття стану
//! Звичайний компонент
export function RegistrationIdentification({
  onClose, //! відкриття/закриття модального вікна
  activeUser, //! 🗣 активний (авторизований) користувач
  onSignOut, //! завершення сеансу облікового запису
  loader, //! ⏳ індикатор завантаження (лоадер)
  isLoadedAircraftsJSON, //! 📂 тригер: якщо завантажено базу даних ЛА з резервного JSON-файла
}) {
  // console.log("RegistrationIdentification 🗣 Активний(авторизований) користувач:", activeUser); //!
  //! Підключаємо aircrafts.json якщо відсутній зв'язок з сервером «aircrafts-DB» 
  if (isLoadedAircraftsJSON) {
    return (
      <div className={css.boxRegistrationIdentification}>
        <h2
          style={{ color: "darkgreen" }}
          className={`${css.titleRegistrationIdentification} ${css.titleReminderRegistrationIdentification}`}>
          <i>Базу даних ЛА завантажено з резервного JSON-файла 📂</i>
        </h2>
      </div>
    )
  } else {
    return (
      <div className={css.boxRegistrationIdentification}>
        {activeUser
          ?
          <h2 className={css.titleRegistrationIdentification}>
            Вітаю вас,
            &nbsp;
            <span className={css.titleUserRegistrationIdentification}>{activeUser.userName}</span>
            &nbsp;
            {/* <span className={css.titleUserRegistrationIdentification} style={{ color: "#d32f2f" }}>{activeUser.userNickName ? `(${activeUser.userNickName})` : null}</span> */}
            {/*//! Робимо першу літеру userNickName Великою (var.1) */}
            {/* <span
            className={css.titleUserRegistrationIdentification}
            style={{ color: "#d32f2f", textTransform: "capitalize" }}
          >
            {activeUser.userNickName
              ? `(${activeUser.userNickName})`
              : null}
          </span> */}
            {/*//! Робимо першу літеру userNickName Великою (var.2) */}
            <span
              className={css.titleUserRegistrationIdentification}
              style={{ color: "#d32f2f" }}
            >
              {activeUser.userNickName
                ? `(${activeUser.userNickName[0]?.toUpperCase()}${activeUser.userNickName.slice(1)})`
                : null}
            </span>
          </h2>
          :
          loader
            ?
            <Loader />
            :
            <h2 className={`${css.titleRegistrationIdentification} ${css.titleReminderRegistrationIdentification}`}>
              <i>Для здійснення покупок необхідно увійти до свого акаунту ⇒</i>
            </h2>
        }
        <div className={css.buttonBoxRegistrationIdentification}>

          {!activeUser && !loader &&
            <button
              className={`${css.buttonRegistrationIdentification} ${css.buttonRegistration}`}
              type="button"
              // onClick={() => console.log('Клік в "Registration"')}
              onClick={onClose}
            // onClick={(event) => onClose(event.currentTarget.textContent)}
            >
              Registration
            </button>
          }

          {!activeUser && !loader &&
            <button
              className={`${css.buttonRegistrationIdentification} ${css.buttonLogin}`}
              type="button"
              // onClick={() => console.log('Клік в "Login"')}
              onClick={onClose}
            // onClick={(event) => onClose(event.currentTarget.textContent)}
            >
              Login
            </button>
          }

          {activeUser && !loader &&
            <>
              <img src={activeUser.userAvatar ?? defaultImage} alt={activeUser.userName} style={{ width: "80px" }} />
              <button
                className={`${css.buttonRegistrationIdentification} ${css.buttonSignOut}`}
                type="button"
                onClick={onSignOut}
              >
                SignOut
              </button>
            </>
          }

        </div>
      </div>
    )
  }
};
