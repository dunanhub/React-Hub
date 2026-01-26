import React from "react";

const Card = ({ title, children, className = "" }) => {
    return (
        // Использывали динамический классы и загаловки
        <div className={`card ${className}`}>
            <h3>{ title }</h3>
            <div className="card-body">
                { children }
            </div>
        </div>
    );
};

export default Card;