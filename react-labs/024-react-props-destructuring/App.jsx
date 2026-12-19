import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
function Status({name,done=false}){return <p>{name}: {done?"Done":"Pending"}</p>;}
function App(){return <Status name="CSS" done/>;}
export default App;
