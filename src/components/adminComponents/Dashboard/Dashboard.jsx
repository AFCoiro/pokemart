import { useNavigate } from "react-router-dom";
import { EditListContainer } from "../EditListContainer/EditListContainer";

export const Dashboard = () => {
    const navigate = useNavigate();

    return (
        <main className="admin">
            <h1>Panel de administración</h1>

            <button
                className="admin__create-button"
                onClick={() => navigate("/admin/new")}
            >
                Crear nuevo producto
            </button>
            <EditListContainer />
        </main>
    );
};