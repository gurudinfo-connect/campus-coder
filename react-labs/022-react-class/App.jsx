import React, {useState,useEffect,useContext,useRef,useReducer,useCallback,useMemo,useTransition,createContext} from "react";
import * as ReactDOM from "react-dom";
class Counter extends React.Component{state={n:0};render(){return <button onClick={()=>this.setState(s=>({n:s.n+1}))}>Count: {this.state.n}</button>;}}
function App(){return <Counter/>;}
export default App;
