import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { setCurrentUser } from "../../store/slices/authSlice";
import { addUser } from "../../store/slices/usersSlice";

const LoginPage: React.FC = () => {
   const [name, setName] = useState("");
   const navigate = useNavigate();
   const dispatch = useAppDispatch();
   const users = useAppSelector((state) => state.users.byId);

   const handleContinue = () => {
      const trimmedName = name.trim();
      if (trimmedName.length <= 3) return;

      const existingUser = Object.values(users).find(
         (user) => user.name.toLowerCase() === trimmedName.toLowerCase(),
      );

      if (existingUser) {
         dispatch(setCurrentUser(existingUser.id));
      } else {
         const newUser = dispatch(addUser(trimmedName)).payload;
         dispatch(setCurrentUser(newUser.id));
      }

      navigate("/feed");
   };

   const isButtonActive = name.trim().length > 3;

   return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
         <div className="max-w-md w-full space-y-8 p-8 bg-white rounded-lg shadow">
            <h2 className="text-2xl font-bold text-center">Введите имя</h2>
            <div className="space-y-4">
               <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value.slice(0, 12))}
                  maxLength={12}
                  placeholder="Имя"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
               />
               <button
                  onClick={handleContinue}
                  disabled={!isButtonActive}
                  className={`w-full py-2 px-4 rounded-md text-white font-medium transition-all duration-200 ${
                     isButtonActive
                        ? "bg-blue-600 hover:bg-blue-700 active:bg-blue-800 active:scale-95 cursor-pointer"
                        : "bg-gray-400 cursor-not-allowed opacity-60"
                  }`}
               >
                  Продолжить
               </button>
            </div>
         </div>
      </div>
   );
};

export default LoginPage;
