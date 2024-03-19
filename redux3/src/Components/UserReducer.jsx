import {createSlice} from '@reduxjs/toolkit'
import { userList } from './Data'
 const userSlice = createSlice({
  name:"users",
  initialState:userList,
  reducers:{
    deleteUser:(state,action)=>{
      const {id} = action.payload;
      const uu = state.find(user=>user.id==id)
      if(uu){
        return state.filter(f=>f.id!==id)
      }
    },
    updateuser:(state,action)=>{
      const {id,name,age,place} = action.payload;
      const uu = state.find(user=>user.id==id)
      if(uu){
uu.name=name;
uu.age=age;
uu.place=place;

      }

    },
    adduser:(state,action)=>{
      state.push(action.payload)
    }
       
  }
 })

 export const {deleteUser, updateuser, adduser} = userSlice.actions;
export default userSlice.reducer;


