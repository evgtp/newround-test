import React, { useState } from "react";
import { useAppDispatch } from "../../hooks/useRedux";
import { addPost } from "../../store/slices/postsSlice";

interface CreatePostFormProps {
   userId: string;
}

const CreatePostForm: React.FC<CreatePostFormProps> = ({ userId }) => {
   const [isFormOpen, setIsFormOpen] = useState(false);
   const [postText, setPostText] = useState("");
   const dispatch = useAppDispatch();

   const handleSubmit = () => {
      if (postText.trim()) {
         dispatch(addPost(userId, postText.trim()));
         setPostText("");
         setIsFormOpen(false);
      }
   };

   if (!isFormOpen) {
      return (
         <button
            onClick={() => setIsFormOpen(true)}
            className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
         >
            + Новый пост
         </button>
      );
   }

   return (
      <div className="mt-4 p-4 border border-gray-200 rounded-lg">
         <textarea
            value={postText}
            onChange={(e) => setPostText(e.target.value)}
            placeholder="Что у вас нового?"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px]"
            autoFocus
         />
         <div className="flex gap-2 mt-2">
            <button
               onClick={handleSubmit}
               disabled={!postText.trim()}
               className={`px-4 py-2 rounded-md text-white font-medium ${
                  postText.trim()
                     ? "bg-blue-600 hover:bg-blue-700"
                     : "bg-gray-400 cursor-not-allowed"
               }`}
            >
               Опубликовать
            </button>
            <button
               onClick={() => {
                  setIsFormOpen(false);
                  setPostText("");
               }}
               className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
            >
               Отмена
            </button>
         </div>
      </div>
   );
};

export default CreatePostForm;
