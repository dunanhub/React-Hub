import React from "react";

// Принимаем title & children для композиции
const Section = ({ title, children }) => {
    return (
        // Использываем только фрагмент
        <>
            {/* Динамический заголовок из пропсов */}
            <h2>{ title }</h2>

            {/* Контент, который передает внутрь компонента (ProductList) */}
            { children }
        </>
    );
};

export default Section