import { createContext, useState, useContext } from "react";

const StoreContext = createContext();

export const StoreProvider = ({ children }) => {
  const [auth, setAuth] = useState(null);
  const [creatorData, setCreatorData] = useState({});
  const [tokenBalance, setTokenBalance] = useState(0);

  return (
    <StoreContext.Provider value={{ auth, setAuth, creatorData, setCreatorData, tokenBalance, setTokenBalance }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => useContext(StoreContext);
