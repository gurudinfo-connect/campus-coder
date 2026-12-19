import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
function App(){const [count,setCount]=useState(0);return <button onClick={()=>setCount(c=>c+1)}>Lessons: {count}</button>;}
export default App;
