import React, { useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { logout } from "../../store/slices/authSlice";
import { updateUserName } from "../../store/slices/usersSlice";
import { subscribe, unsubscribe } from "../../store/slices/subscriptionsSlice";
import CreatePostForm from "./CreatePostForm";
import ProfilePostItem from "./ProfilePostItem";

const ProfilePage: React.FC = () => {
   const { userId } = useParams<{ userId: string }>();
   const location = useLocation();
   const navigate = useNavigate();
   const dispatch = useAppDispatch();

   const [isEditingName, setIsEditingName] = useState(false);
   const [editedName, setEditedName] = useState("");

   const currentUserId = useAppSelector((state) => state.auth.currentUserId);
   const user = useAppSelector((state) =>
      userId ? state.users.byId[userId] : null,
   );
   const posts = useAppSelector((state) => state.posts.byId);
   const postsIds = useAppSelector((state) => state.posts.allIds);
   const subscriptions = useAppSelector((state) => state.subscriptions.byPair);

   if (!currentUserId) {
      navigate("/login");
      return null;
   }

   if (!userId || !user) {
      return <div>Пользователь не найден</div>;
   }

   const isOwnProfile = currentUserId === userId;

   const userPostsIds = postsIds.filter(
      (postId) => posts[postId]?.userId === userId,
   );

   const followersCount = Object.values(subscriptions).filter(
      (sub) => sub.followingId === userId,
   ).length;

   const followingCount = Object.values(subscriptions).filter(
      (sub) => sub.followerId === userId,
   ).length;

   const isSubscribed = Object.values(subscriptions).some(
      (sub) => sub.followerId === currentUserId && sub.followingId === userId,
   );

   const handleNameClick = () => {
      if (isOwnProfile) {
         setIsEditingName(true);
         setEditedName(user.name);
      }
   };

   const handleNameSave = () => {
      if (editedName.trim() && editedName !== user.name) {
         dispatch(updateUserName({ userId, newName: editedName.trim() }));
      }
      setIsEditingName(false);
   };

   const handleSubscribe = () => {
      if (isSubscribed) {
         dispatch(
            unsubscribe({ followerId: currentUserId, followingId: userId }),
         );
      } else {
         dispatch(
            subscribe({ followerId: currentUserId, followingId: userId }),
         );
      }
   };

   const handleLogout = () => {
      dispatch(logout());
      navigate("/login");
   };

   const handleBack = () => {
      const from = location.state?.from;
      if (from) {
         navigate(from);
      } else {
         navigate("/feed");
      }
   };

   const handleFollowersClick = () => {
      navigate(`/profile/${userId}/followers`, {
         state: { from: location.pathname },
      });
   };

   const handleFollowingClick = () => {
      navigate(`/profile/${userId}/following`, {
         state: { from: location.pathname },
      });
   };

   const backButtonText = location.state?.from ? "Назад" : "В ленту";

   return (
      <div className="max-w-2xl mx-auto p-4">
         <div className="flex justify-between items-center mb-6">
            <button onClick={handleBack} className="btn-secondary">
               {backButtonText}
            </button>
            {isOwnProfile && (
               <button onClick={handleLogout} className="btn-danger">
                  Выйти
               </button>
            )}
         </div>

         <div className="bg-white p-6 rounded-lg shadow mb-6">
            <div className="flex justify-between items-start mb-4">
               <div>
                  {isEditingName ? (
                     <div className="flex gap-2">
                        <input
                           type="text"
                           value={editedName}
                           onChange={(e) =>
                              setEditedName(e.target.value.slice(0, 12))
                           }
                           maxLength={12}
                           className="px-2 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                           autoFocus
                        />
                        <button
                           onClick={handleNameSave}
                           className="btn-success"
                        >
                           Сохранить
                        </button>
                     </div>
                  ) : (
                     <h1
                        className={`text-2xl font-bold ${
                           isOwnProfile
                              ? "cursor-pointer hover:text-blue-600 active:text-blue-800"
                              : ""
                        }`}
                        onClick={handleNameClick}
                     >
                        {user.name}
                     </h1>
                  )}
               </div>
               {!isOwnProfile && (
                  <button
                     onClick={handleSubscribe}
                     className={isSubscribed ? "btn-secondary" : "btn-primary"}
                  >
                     {isSubscribed ? "Отписаться" : "Подписаться"}
                  </button>
               )}
            </div>

            <div className="flex gap-4 mb-4">
               <button
                  onClick={handleFollowersClick}
                  className="nav-link font-medium"
               >
                  {followersCount} подписчиков
               </button>
               <span className="text-gray-400">•</span>
               <button
                  onClick={handleFollowingClick}
                  className="nav-link font-medium"
               >
                  {followingCount} подписок
               </button>
            </div>

            {isOwnProfile && <CreatePostForm userId={userId} />}
         </div>

         <div className="space-y-4">
            <h2 className="text-xl font-semibold mb-4">Посты</h2>
            {userPostsIds.length === 0 ? (
               <p className="text-center text-gray-500 py-8">
                  {isOwnProfile
                     ? "У вас пока нет постов"
                     : "У пользователя пока нет постов"}
               </p>
            ) : (
               userPostsIds.map((postId) => (
                  <ProfilePostItem key={postId} postId={postId} />
               ))
            )}
         </div>
      </div>
   );
};

export default ProfilePage;
