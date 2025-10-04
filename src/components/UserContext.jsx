import React, { createContext, useReducer, useContext } from "react";


const initialState = {
  xp: 0,
  level: 1,
  badges: [],
  username: null, 
};


function reducer(state, action) {
  switch (action.type) {
    case "ADD_XP": {
      const newXp = state.xp + action.payload;
      const newLevel = Math.floor(newXp / 100) + 1;
      return { ...state, xp: newXp, level: newLevel };
    }

    case "ADD_BADGE": {
      if (state.badges.includes(action.payload)) return state;
      return { ...state, badges: [...state.badges, action.payload] };
    }

    case "SET_USERNAME": {
      return { ...state, username: action.payload };
    }

    case "LOGOUT": {
      return { ...initialState }; 
    }

    default:
      return state;
  }
}


const UserContext = createContext();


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
