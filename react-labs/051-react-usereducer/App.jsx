import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
function reducer(n,action){if(action.type==="add")return Math.min(5,n+1);if(action.type==="reset")return 0;return n;}
function App(){const [n,dispatch]=useReducer(reducer,0);return <><p>{n}/5 lessons</p><button onClick={()=>dispatch({type:"add"})}>Add</button><button onClick={()=>dispatch({type:"reset"})}>Reset</button></>;}
export default App;
