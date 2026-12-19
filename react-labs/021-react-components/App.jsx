import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
function CourseCard({title}){return <article><h3>{title}</h3><p>Start learning</p></article>;}
function App(){return <><CourseCard title="HTML"/><CourseCard title="React"/></>;}
export default App;
