import { useState } from "react";

const Blog = () => {
    const [count, setCount] = useState<number>(0);

    const handleClick = () => {
        setCount(prev => prev + 1);
    }

    return (
        <div>
            <div>Count: {count}</div>
            <button type="button" onClick={handleClick}>Click me!</button>
        </div>
        
    )
}

export default Blog;