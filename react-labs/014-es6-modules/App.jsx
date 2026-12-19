import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
function Course(){return <p>Reusable course component</p>;}
function App(){return <Course/>;}
export default App;
