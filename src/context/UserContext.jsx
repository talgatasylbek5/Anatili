// src/context/UserContext.jsx
import { createContext, useContext, useReducer } from "react";

const UserContext = createContext();

const initialState = {
  xp: 0,
  level: 1,
  badges: [],
  username: "Қолданушы",
};

function reducer(state, action) {
  switch (action.type) {
    case "ADD_XP": {
      const newXp = state.xp + (action.payload || 0);
      const newLevel = Math.floor(newXp / 100) + 1;
      return { ...state, xp: newXp, level: newLevel };
    }
    case "ADD_BADGE":
      return { ...state, badges: [...state.badges, action.payload] };
    case "RESET":
      return initialState;
    default:
      return state;
  }
}

export function UserProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <UserContext.Provider value={{ state, dispatch }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}
