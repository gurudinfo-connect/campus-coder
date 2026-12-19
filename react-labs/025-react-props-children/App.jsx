import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
function Panel({children}){return <section style={{border:"1px solid #2359d1",padding:12}}>{children}</section>;}
function App(){return <Panel><h2>Notes</h2><p>Read first.</p></Panel>;}
export default App;
