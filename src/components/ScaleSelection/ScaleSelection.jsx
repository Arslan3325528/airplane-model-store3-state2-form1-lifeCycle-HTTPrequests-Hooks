import { useState, useEffect, useMemo } from "react";

import css from "./ScaleSelection.module.css";


//? Підняття стану та передача пропсів батьківському компоненту
//! Функціональний компонент з хуками
export const ScaleSelection = ({
  modelScale: modelScaleProp,
  isLocked,
  aircrafts,
  onGetModelsSelectedScale
}) => {

  //! Локальний стан компонента
  const [modelScale, setModelScale] = useState(modelScaleProp);

  //! 🔄 Синхронізація локального стану з props
  useEffect(() => {
    setModelScale(modelScaleProp);
  }, [modelScaleProp]);


  //! Обробник зміни масштабу моделі
  const handleChangeModelScale = (event) => {
    // console.log("Зміна масштабу моделі");
    // console.log("event.currentTarget:", event.currentTarget);
    // console.log("event.currentTarget.name:", event.currentTarget.name);
    // console.log("event.currentTarget.value:", event.currentTarget.value);

    //! Деструктуризуємо:
    const { value } = event.currentTarget;

    //! Знаходимо масив моделей обраного масштабу
    const modelsSelectedScale =
      value === "all"
        ? aircrafts
        : aircrafts.filter(aircraft =>
          aircraft.model.scale.some(item => item === Number(value))
        );

    //! Зберігаємо значення select у state
    setModelScale(value);

    //! Підняття стану - передача modelsSelectedScale та value в App.jsx
    onGetModelsSelectedScale(modelsSelectedScale, value);
  };


  //! Формуємо діапазон значень для select за допомогою Set
  const brandSelectionOption = useMemo(() => {
    return [
      ...new Set(
        aircrafts.flatMap(aircraft => aircraft.model.scale)
      ),
      32
    ].sort((a, b) => b - a);
  }, [aircrafts]);


  console.log("******************************************************");
  console.log("📕Масштаб моделі:", modelScale);
  console.log("📕Диапазон(масив) значень для select:", brandSelectionOption);
  console.log("******************************************************");


  return (
    <div className={css.scaleSelectionBox}>
      {!isLocked &&
        <>
          <h3 className={css.scaleSelectionTitle}>
            Оберіть масштаб моделі:
          </h3>
          <label>
            {/* масштаб моделі */}
            <select
              className={css.scaleSelectionSelect}
              name="modelScale"
              value={modelScale}
              onChange={handleChangeModelScale}
              disabled={isLocked} //! блокування, якщо активна кнопка «Кошик»
            >
              <option className={css.scaleSelectionOption} value="all">
                Всі
              </option>
              {/* //! Формуємо динамічну розмітку значень select */}
              {brandSelectionOption.map(brand => (
                <option
                  className={css.scaleSelectionOption}
                  key={brand}
                  value={String(brand)}
                >
                  {brand}
                </option>
              ))}
            </select>
          </label>
        </>
      }
    </div>
  );
};
