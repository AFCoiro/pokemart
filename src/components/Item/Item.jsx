import "./Item.css";
import { CATEGORIES } from "../../data/categories";

export const Item = ({ name, category, image, cost, children }) => {
    return (
        <article className="item">
            <div className={`item-banner item-banner--${category}`}>
                <span className="item-banner_label">{CATEGORIES[category] ?? category}</span>
            </div>

            <header className="item-header">
                <h2 className="item-name">{name}</h2>
            </header>

            <div className="item-img">
                <img src={image} alt={name} />
            </div>

            <footer className="item-cont">
                <span className="item-price">{cost} tokens</span>
                {children}
            </footer>
        </article>
    )
}