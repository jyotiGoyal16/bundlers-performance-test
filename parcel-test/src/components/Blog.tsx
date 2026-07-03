import { useState } from "react";
import { add } from "../helper";

const Blog = () => {
    const [count, setCount] = useState<number>(0);

    const handleClick = () => {
        setCount(prev => prev + 1);
    }

    return (
        <div>
            <div></div>
            <div>test: {add(2, 20)}: {count}</div>
            <button type="button" onClick={handleClick}>Click me!</button>
        </div>
        
    )
}

export default Blog;