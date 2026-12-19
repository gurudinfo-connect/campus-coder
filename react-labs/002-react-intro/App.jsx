import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
function Badge({name}){return <strong>{name}</strong>;}
function App(){return <p>Subject: <Badge name="React" /></p>;}
export default App;
