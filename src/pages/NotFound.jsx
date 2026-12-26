import { Link } from "react-router-dom";

const NotFound = () => {
return(
    <div className="text-center mt-4">
        <h1>Página no encontrada :(</h1>
        <Link
        to="/"
        className="mt-3">
            Volver al inicio
        </Link>
    </div>
)
};

export default NotFound;