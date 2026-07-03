import { Link } from "react-router-dom";

const HomePage = () => {
    return(
        <div>
            <h1>Welcome to builder test</h1>
            <Link to="/about">Go to about</Link>
        </div>
    )
}

export default HomePage;