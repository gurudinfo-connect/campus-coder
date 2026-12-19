import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
function App(){return <ol>{["JSX and components","State and forms","Routing and hooks","Capstone"].map(x=><li key={x}>{x}</li>)}</ol>;}
export default App;
