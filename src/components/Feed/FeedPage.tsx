import React, { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAppSelector } from "../../hooks/useRedux";
import PostItem from "./PostItem";

type FeedMode = "all" | "subscriptions";

const FeedPage: React.FC = () => {
   const [mode, setMode] = useState<FeedMode>("all");
   const navigate = useNavigate();
   const currentUserId = useAppSelector((state) => state.auth.currentUserId);

   const posts = useAppSelector((state) => state.posts.byId);
   const postsIds = useAppSelector((state) => state.posts.allIds);
   const subscriptions = useAppSelector((state) => state.subscriptions.byPair);

   useEffect(() => {
      if (!currentUserId) {
         navigate("/login");
      }
   }, [currentUserId, navigate]);

   const filteredPostsIds = useMemo(() => {
      if (!currentUserId) return [];

      if (mode === "all") {
         return postsIds;
      }

      const followingIds = Object.values(subscriptions)
         .filter((sub) => sub.followerId === currentUserId)
         .map((sub) => sub.followingId);

      const allowedUserIds = followingIds;

      const filtered = postsIds.filter((postId) => {
         const post = posts[postId];
         return post && allowedUserIds.includes(post.userId);
      });

      return filtered;
   }, [mode, postsIds, posts, subscriptions, currentUserId]);

   const handleGoToProfile = () => {
      if (currentUserId) {
         navigate(`/profile/${currentUserId}`);
      }
   };

   if (!currentUserId) {
      return <div>Перенаправление на страницу входа...</div>;
   }

   return (
      <div className="max-w-2xl mx-auto p-4">
         <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold">Лента постов</h1>
            <button onClick={handleGoToProfile} className="btn-primary">
               В профиль
            </button>
         </div>

         <div className="flex gap-4 mb-6">
            <button
               onClick={() => setMode("all")}
               className={`tab-button ${
                  mode === "all" ? "tab-button-active" : "tab-button-inactive"
               }`}
            >
               Все посты
            </button>
            <button
               onClick={() => setMode("subscriptions")}
               className={`tab-button ${
                  mode === "subscriptions"
                     ? "tab-button-active"
                     : "tab-button-inactive"
               }`}
            >
               Подписки
            </button>
         </div>

         <div className="space-y-4">
            {filteredPostsIds.length === 0 ? (
               <p className="text-center text-gray-500 py-8">
                  {mode === "all"
                     ? "Нет постов"
                     : "Нет постов от пользователей, на которых вы подписаны"}
               </p>
            ) : (
               filteredPostsIds.map((postId) => {
                  return (
                     <div
                        key={postId}
                        className="border-b border-gray-200 pb-4"
                     >
                        <PostItem postId={postId} />
                     </div>
                  );
               })
            )}
         </div>
      </div>
   );
};

export default FeedPage;
