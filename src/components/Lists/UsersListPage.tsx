import React, { useState, useMemo, useEffect } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { useAppSelector } from "../../hooks/useRedux";

interface UsersListPageProps {
   type: "followers" | "following";
}

const USERS_PER_PAGE = 5;

const UsersListPage: React.FC<UsersListPageProps> = ({ type }) => {
   const { userId } = useParams<{ userId: string }>();
   const location = useLocation();
   const navigate = useNavigate();
   const [displayCount, setDisplayCount] = useState(USERS_PER_PAGE);

   const currentUserId = useAppSelector((state) => state.auth.currentUserId);
   const users = useAppSelector((state) => state.users.byId);
   const subscriptions = useAppSelector((state) => state.subscriptions.byPair);

   useEffect(() => {
      if (!currentUserId) {
         navigate("/login");
      }
   }, [currentUserId, navigate]);

   const userIds = useMemo(() => {
      if (!userId) return [];

      if (type === "followers") {
         return Object.values(subscriptions)
            .filter((sub) => sub.followingId === userId)
            .map((sub) => sub.followerId);
      } else {
         return Object.values(subscriptions)
            .filter((sub) => sub.followerId === userId)
            .map((sub) => sub.followingId);
      }
   }, [subscriptions, userId, type]);

   if (!currentUserId) {
      return <div>Перенаправление на страницу входа...</div>;
   }

   if (!userId) {
      return <div>Пользователь не найден</div>;
   }

   const displayedUserIds = userIds.slice(0, displayCount);
   const hasMore = userIds.length > displayCount;

   const handleUserClick = (clickedUserId: string) => {
      navigate(`/profile/${clickedUserId}`, {
         state: { from: location.pathname },
      });
   };

   const handleBack = () => {
      const from = location.state?.from;
      if (from) {
         navigate(from);
      } else {
         navigate(`/profile/${userId}`);
      }
   };

   const handleLoadMore = () => {
      setDisplayCount((prev) => prev + USERS_PER_PAGE);
   };

   const title = type === "followers" ? "Подписчики" : "Подписки";

   return (
      <div className="max-w-2xl mx-auto p-4">
         <div className="flex items-center gap-4 mb-6">
            <button onClick={handleBack} className="btn-secondary">
               Назад
            </button>
            <h1 className="text-2xl font-bold">{title}</h1>
         </div>

         <div className="bg-white rounded-lg shadow divide-y">
            {displayedUserIds.length === 0 ? (
               <p className="text-center text-gray-500 py-8">
                  {type === "followers" ? "Нет подписчиков" : "Нет подписок"}
               </p>
            ) : (
               displayedUserIds.map((uid) => {
                  const user = users[uid];
                  if (!user) return null;

                  return (
                     <button
                        key={uid}
                        onClick={() => handleUserClick(uid)}
                        className="user-item"
                     >
                        <span className="font-medium nav-link">
                           {user.name}
                        </span>
                        {uid === currentUserId && (
                           <span className="ml-2 text-sm text-gray-500">
                              (это вы)
                           </span>
                        )}
                     </button>
                  );
               })
            )}
         </div>

         {hasMore && (
            <div className="mt-6 text-center">
               <button onClick={handleLoadMore} className="btn-primary">
                  Загрузить ещё
               </button>
            </div>
         )}
      </div>
   );
};

export default UsersListPage;
