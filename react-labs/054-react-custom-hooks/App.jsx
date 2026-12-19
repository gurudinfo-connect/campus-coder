import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
function useCounter(){const [n,setN]=useState(0);return {n,add:()=>setN(v=>v+1),reset:()=>setN(0)};}
function App(){const a=useCounter(),b=useCounter();return <><button onClick={a.add}>HTML: {a.n}</button><button onClick={b.add}>React: {b.n}</button></>;}
export default App;
