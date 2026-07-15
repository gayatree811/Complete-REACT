import { useState } from "react";

export default function LikeButton() {
    const [liked, setLiked] = useState(false);

    const toggleLike = () => {
        setLiked(!liked);
    };

    return (
        <div>
            {liked ? (
                <i
                    className="fa-solid fa-heart"
                    onClick={toggleLike}
                    style={{ color: "red", fontSize: "30px", cursor: "pointer" }}
                ></i>
            ) : (
                <i
                    className="fa-regular fa-heart"
                    onClick={toggleLike}
                    style={{ color: "red", fontSize: "30px", cursor: "pointer" }}
                ></i>
            )}
        </div>
    );
}