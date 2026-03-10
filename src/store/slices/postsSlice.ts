import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { type Post } from "../../types/Post";
import { v4 as uuidv4 } from "uuid";

interface PostsState {
   byId: Record<string, Post>;
   allIds: string[];
}

const initialState: PostsState = {
   byId: {},
   allIds: [],
};

const postsSlice = createSlice({
   name: "posts",
   initialState,
   reducers: {
      addPost: {
         reducer: (state, action: PayloadAction<Post>) => {
            const post = action.payload;
            state.byId[post.id] = post;
            state.allIds.unshift(post.id);
         },
         prepare: (userId: string, text: string) => ({
            payload: {
               id: uuidv4(),
               userId,
               text,
               createdAt: new Date().toISOString(),
               likes: [],
            },
         }),
      },
      toggleLike: (
         state,
         action: PayloadAction<{ postId: string; userId: string }>,
      ) => {
         const { postId, userId } = action.payload;
         const post = state.byId[postId];

         if (post) {
            const likes = Array.isArray(post.likes) ? [...post.likes] : [];
            const likeIndex = likes.indexOf(userId);

            if (likeIndex === -1) {
               likes.push(userId);
            } else {
               likes.splice(likeIndex, 1);
            }

            state.byId[postId] = {
               ...post,
               likes,
            };
         }
      },
      loadPostsFromStorage: (_state, action: PayloadAction<PostsState>) => {
         return action.payload;
      },
   },
});

export const { addPost, toggleLike, loadPostsFromStorage } = postsSlice.actions;
export default postsSlice.reducer;
