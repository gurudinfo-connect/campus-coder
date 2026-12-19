import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
const double=n=>n*2;
function App(){return <p>{double(6)}</p>;}
export default App;
