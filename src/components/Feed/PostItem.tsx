import React from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { toggleLike } from "../../store/slices/postsSlice";

interface PostItemProps {
   postId: string;
}

const PostItem: React.FC<PostItemProps> = ({ postId }) => {
   const navigate = useNavigate();
   const dispatch = useAppDispatch();
   const currentUserId = useAppSelector((state) => state.auth.currentUserId);
   const post = useAppSelector((state) => state.posts.byId[postId]);
   const user = useAppSelector((state) =>
      post ? state.users.byId[post.userId] : null,
   );
   const users = useAppSelector((state) => state.users.byId);

   if (!post || !user || !currentUserId) {
      return null;
   }

   const formattedDate = new Date(post.createdAt).toLocaleString("ru-RU", {
      hour: "2-digit",
      minute: "2-digit",
   });

   const handleUserClick = (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      navigate(`/profile/${user.id}`);
   };

   const handleLikeClick = (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      dispatch(toggleLike({ postId, userId: currentUserId }));
   };

   const likes = post.likes || [];
   const isLiked = likes.includes(currentUserId);

   const likedUsers = likes
      .slice(0, 3)
      .map((id) => users[id]?.name)
      .filter(Boolean);

   const likesCount = likes.length;
   const additionalLikes = likesCount - 3;

   return (
      <div className="post-card">
         <div className="flex items-center gap-2 mb-2">
            <button
               onClick={handleUserClick}
               className="font-semibold nav-link"
            >
               {user.name}
            </button>
            <span className="text-sm text-gray-500">{formattedDate}</span>
         </div>

         <p className="text-gray-800 whitespace-pre-wrap mb-3">{post.text}</p>

         {likesCount > 0 && (
            <div className="text-sm text-gray-600 mb-2">
               <span className="font-medium">Понравилось: </span>
               {likedUsers.join(", ")}
               {additionalLikes > 0 && ` и ещё ${additionalLikes}`}
            </div>
         )}

         <button
            onClick={handleLikeClick}
            className={`like-button ${
               isLiked ? "like-button-active" : "like-button-inactive"
            }`}
         >
            <svg
               className={`like-icon ${
                  isLiked ? "like-icon-active" : "like-icon-inactive"
               }`}
               viewBox="0 0 24 24"
               stroke="currentColor"
               strokeWidth="2"
            >
               <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            <span>{likesCount}</span>
         </button>
      </div>
   );
};

export default PostItem;
