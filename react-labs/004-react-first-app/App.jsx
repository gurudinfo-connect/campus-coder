import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
function Header(){return <header><h1>CC Courses</h1></header>;}
function App(){return <><Header/><main>Choose a lesson</main></>;}
export default App;
