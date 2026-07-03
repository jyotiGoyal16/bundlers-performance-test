import { useState } from "react";
import "../helper";

const Blog = () => {
    const [count, setCount] = useState<number>(1);

    const handleClick = () => {
        setCount(prev => prev + 1);
    }

    return (
        <div>
            <div>Count: {count}</div>
            <button type="button" onClick={handleClick}>Clickme!</button>
            {/* <div>{add(2, 6)}</div> */}
        </div>
        
    )
}

export default Blog;