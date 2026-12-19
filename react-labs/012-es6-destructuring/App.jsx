import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
function Card({title="Untitled",hours}){return <p>{title} · {hours} hours</p>;}
function App(){return <Card title="React" hours={8}/>;}
export default App;
