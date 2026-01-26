import React from "react";

const ItemList = () => {
    const items = [
        { id: 1, name: "Apple" },
        { id: 2, name: "Banana" },
        { id: 3, name: "Cherry" }
    ];
    
    return(
        <>
            <h2>Item List</h2>
            <ul>
                {/* Мапим массив в список тега li */}
                {items.map((item) => (
                    <li key = {item.id}>
                        {item.name}
                    </li>
                ))}
            </ul>
            {/* Выражение для подсчета итогово */}
            <p>Total: {items.length} items</p>
        </>
    )
}

export default ItemList;