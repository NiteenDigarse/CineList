
import { Link } from "react-router-dom";
import "./NotFound.css";

function NotFound() {
    return (
        <main className="not-found">

            <div className="not-found-content">

                <span className="not-found-brand">
                    Cine<span>List</span>
                </span>

                <h1>404</h1>

                <h2>Oops! Movie Not Found</h2>

                <p>
                    Looks like this page has disappeared
                    from our movie collection.
                </p>

                <Link to="/" className="not-found-button">
                    ← Back to Home
                </Link>

            </div>

        </main>
    );
}

export default NotFound;
