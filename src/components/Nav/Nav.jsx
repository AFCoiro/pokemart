import "./Nav.css";
import { NavLink } from "react-router-dom";
import { Nav as BsNav } from "react-bootstrap";
import { ShoppingBag } from "pixelarticons/react";

import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { CATEGORIES } from "../../data/categories";

export const Nav = () => {
    const { numOfItems } = useCart();
    const totalItems = numOfItems();

    const { user, logout, loading } = useAuth();

    if (loading) return null;

    return (
        <BsNav className="nav-list">
            {Object.entries(CATEGORIES).map(([key, value]) => (
                <BsNav.Link
                    key={key}
                    as={NavLink}
                    to={`/category/${key}`}
                    className={({ isActive }) => isActive ? "active" : ""}
                >
                    {value}
                </BsNav.Link>
            ))}

            {user ? (
                <>
                    <BsNav.Link
                        as={NavLink}
                        to="/admin"
                        end
                        className={({ isActive }) => isActive ? "active" : ""}
                    >
                        Dashboard
                    </BsNav.Link>

                    <BsNav.Link
                        as="button"
                        onClick={logout}
                        className="logout-button"
                        >
                        Cerrar sesión
                    </BsNav.Link>
                </>
            ) : (
                <BsNav.Link
                    as={NavLink}
                    to="/cart"
                    aria-label="Carrito de compras"
                    className={({ isActive }) => isActive ? "active" : ""}
                >
                    <span className="cart-icon">
                        <ShoppingBag width={32} height={32}/>
                        {totalItems > 0 && (
                            <span className="cart-num">{totalItems}</span>
                        )}
                    </span>
                </BsNav.Link>
            )}
        </BsNav>
    );
};