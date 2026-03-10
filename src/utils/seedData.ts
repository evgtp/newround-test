import { store } from "../store";
import { addUser } from "../store/slices/usersSlice";
import { addPost, toggleLike } from "../store/slices/postsSlice";
import { subscribe } from "../store/slices/subscriptionsSlice";

const usersData = [
   "Вася",
   "Петя",
   "Ксюша",
   "Игорь",
   "Женя",
   "Маша",
   "Руслан",
   "Стас",
];

const postsData: Record<string, { text: string; likes: string[] }[]> = {
   Вася: [
      {
         text: "Всем привет, я разработчик ROUND!",
         likes: ["Петя", "Ксюша", "Игорь"],
      },
   ],
   Женя: [
      {
         text: "Я готовлю самый лучший медовик",
         likes: ["Вася", "Маша", "Руслан"],
      },
   ],
   Руслан: [
      {
         text: "У меня есть велосипед",
         likes: ["Женя", "Стас"],
      },
   ],
   Петя: [
      {
         text: "Изучаю TypeScript, очень нравится!",
         likes: ["Вася", "Ксюша"],
      },
   ],
   Маша: [
      {
         text: "Сегодня был отличный день в парке",
         likes: ["Женя", "Руслан", "Стас"],
      },
   ],
   Ксюша: [
      {
         text: "Новый фильм Marvel - огонь! 🔥",
         likes: ["Петя", "Игорь", "Вася"],
      },
   ],
};

const subscriptionsData: [string, string][] = [
   ["Вася", "Петя"],
   ["Вася", "Ксюша"],
   ["Петя", "Вася"],
   ["Петя", "Женя"],
   ["Ксюша", "Маша"],
   ["Ксюша", "Руслан"],
   ["Игорь", "Вася"],
   ["Игорь", "Стас"],
   ["Женя", "Руслан"],
   ["Женя", "Маша"],
   ["Маша", "Женя"],
   ["Маша", "Ксюша"],
   ["Руслан", "Женя"],
   ["Руслан", "Стас"],
   ["Стас", "Руслан"],
   ["Стас", "Петя"],
];

export const seedInitialData = () => {
   localStorage.clear();

   const userIds: Record<string, string> = {};

   usersData.forEach((userName) => {
      const action = addUser(userName);
      store.dispatch(action);
      userIds[userName] = action.payload.id;
   });

   Object.entries(postsData).forEach(([userName, postsList]) => {
      const userId = userIds[userName];
      if (userId) {
         postsList.forEach((postData) => {
            const postAction = addPost(userId, postData.text);
            const date = new Date();
            date.setHours(date.getHours() - Math.random() * 24);
            postAction.payload.createdAt = date.toISOString();
            store.dispatch(postAction);

            postData.likes.forEach((likeName) => {
               const likeUserId = userIds[likeName];
               if (likeUserId) {
                  store.dispatch(
                     toggleLike({
                        postId: postAction.payload.id,
                        userId: likeUserId,
                     }),
                  );
               }
            });
         });
      }
   });

   subscriptionsData.forEach(([followerName, followingName]) => {
      const followerId = userIds[followerName];
      const followingId = userIds[followingName];
      if (followerId && followingId) {
         store.dispatch(subscribe({ followerId, followingId }));
      }
   });
};
