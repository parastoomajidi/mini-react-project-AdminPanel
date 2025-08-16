import React ,{ useReducer } from "react";
import "../Styles/AdminPanel.css"
import { type } from "@testing-library/user-event/dist/type";

const userData=[
    {id: 1, name:"Parastoo", email:"parastooDev@gmail.com"},
    {id: 2, name:"Sara", email:"sara@gmail.com"},
    {id: 3, name:"Mani", email:"maniS@gmail.com"},
    {id: 4, name:"Test", email:"Testi@gmail.com"},
    {id: 5, name:"Nina", email:"nina@gmail.com"},
    {id: 6, name:"Iman", email:"iman@gmail.com"},
    {id: 7, name:"Amir", email:"amir@gmail.com"},
];
// defualt value
const iniailState ={
    filter:"",
    sort:"asc",
    currentPage:1,
    itemPerPage:4,
};
// reducer is a function and have 2 value, reducer and defult value
function reducer(state, action){
    // js code
    switch(action.type){
        case "SET_FILTER":
          return{...state, filter:action.payload, currentPage:1};
        case "TOGGEL_SORT":
          return{...state, sort:state.sort === "asc" ? "des" :"asc"};
        case "SET_PAGE":
            return{...state, currentPage :action.payload };
        default:
            return state;
    }
}

export const AdminPanel=()=>{

    const [state, dispatch]=useReducer(reducer, iniailState);

    const  filterUsers = userData.filter(user =>
        user.name.toLocaleLowerCase().includes(state.filter.toLocaleLowerCase())

    )
    .sort((a,b)=>{
    const compare= a.name.toLocaleLowerCase(b.name);
    return state.sort=== "asc" ? compare :compare
})
    const  startIdx = (state.currentPage-1) * state.itemPerPage;
    const paginatedUsers = filterUsers.slice(startIdx, startIdx+state.itemPerPage);
    const totalPages = Math.ceil(filterUsers.length/state.itemPerPage);


        return(
            <div className="admin_panel">
                <h2>Admin Panle</h2>

                <div className="controls">
                    <input  
                    type="text"
                    placeholder="Filter by name..."
                    value={state.filter}
                    onChange={(e)=>
                        dispatch({type:"SET_FILTER", payload:e.target.value })    
                    }
                    />
                    <button onClick={()=> dispatch({type: "TOGGEL_SORT"})}>
                        sort:{state.sort === "asc" ? "A Z": "Z A"}
                    </button>
                </div>
                <table>
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Name</th>
                            <th>Email</th>
                        </tr>
                    </thead>
                    <tbody>
                        {paginatedUsers.map((user)=>(
                            <tr key={user.id}>
                                <td>{user.id}</td>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                            </tr>
                        ))}
                        {paginatedUsers.length === 0 &&(
                            <tr>
                                <td colSpan="3" style={{textAlign:"center"}}>User Not Found :(</td>
                            </tr>
                        )}
                    </tbody>
                </table>
                <div className="pagination">
                    {Array.from({length:totalPages}, (_, i)=>(
                        <button
                    key={i}
                    className={state.currentPage === i+1 ? "active" : ""} 
                    onClick={()=> dispatch({type: "SET_PAGE", payload:i+1})}
                    >
                        {i+1}
                    </button>
                    ))}
                </div>
            </div>
    );
};