import React from "react";
import GlobalState from "./state/GlobalState";

const MainContextProvider = ({ children }) => {
  return <GlobalState>{children}</GlobalState>;
};

export default MainContextProvider;
