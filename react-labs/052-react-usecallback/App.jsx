import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
const Child=React.memo(function Child({onAdd}){return <button onClick={onAdd}>Add lesson</button>;});
function App(){const [n,setN]=useState(0);const add=useCallback(()=>setN(v=>v+1),[]);return <><p>{n}</p><Child onAdd={add}/></>;}
export default App;
