import React from "react";

const CombinedList = () => {
    // Данные выводим пропсами
    const items = [
        { id: 1, name: "Apple" },
        { id: 2, name: "Banana" },
        { id: 3, name: "Cherry" }
    ];

    return (
        <>
            {/* Заголовок */}
            <h2>Inventory Overview</h2>

            {/* Выводим список через map */}
            <ul>
                {items.map((item) = (
                    <li key = {item.id}>
                        {itemsm.name}
                    </li>
                ))}
            </ul>

            {/* Выводим Итоговый счет */}
            <p>Total: {item.length} items</p>
        </>
    );
};

export default CombinedList;