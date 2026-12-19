import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
function Course({title,level="Beginner"}){return <p>{title} — {level}</p>;}
function App(){return <Course title="React" level="Intermediate"/>;}
export default App;
