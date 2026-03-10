import { Routes, Route, Navigate } from "react-router-dom";
import { useAppSelector } from "./hooks/useRedux";
import LoginPage from "./components/Auth/LoginPage";
import FeedPage from "./components/Feed/FeedPage";
import ProfilePage from "./components/Profile/ProfilePage";
import UsersListPage from "./components/Lists/UsersListPage";

function App() {
   const currentUserId = useAppSelector((state) => state.auth.currentUserId);

   return (
      <Routes>
         <Route
            path="/login"
            element={!currentUserId ? <LoginPage /> : <Navigate to="/feed" />}
         />
         <Route
            path="/feed"
            element={currentUserId ? <FeedPage /> : <Navigate to="/login" />}
         />
         <Route
            path="/profile/:userId"
            element={currentUserId ? <ProfilePage /> : <Navigate to="/login" />}
         />
         <Route
            path="/profile/:userId/followers"
            element={
               currentUserId ? (
                  <UsersListPage type="followers" />
               ) : (
                  <Navigate to="/login" />
               )
            }
         />
         <Route
            path="/profile/:userId/following"
            element={
               currentUserId ? (
                  <UsersListPage type="following" />
               ) : (
                  <Navigate to="/login" />
               )
            }
         />
         <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
   );
}

export default App;
