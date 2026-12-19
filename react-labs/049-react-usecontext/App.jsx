import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
const Theme=createContext("light");
function Label(){const theme=useContext(Theme);return <p>Theme: {theme}</p>;}
function App(){return <Theme.Provider value="blue"><Label/></Theme.Provider>;}
export default App;
