import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
const LazyCard=React.lazy(()=>new Promise(resolve=>setTimeout(()=>resolve({default:()=> <p>Course loaded</p>}),700)));
function App(){return <React.Suspense fallback={<p>Loading course…</p>}><LazyCard/></React.Suspense>;}
export default App;
