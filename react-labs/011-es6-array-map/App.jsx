import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
function App(){const courses=[{id:1,name:"HTML"},{id:2,name:"React"}];return <ul>{courses.map(c=><li key={c.id}>{c.name}</li>)}</ul>;}
export default App;
