import { model, Schema } from "mongoose"
import { ITodo } from "./todoInterface"

const schemaTodo =new  Schema<ITodo>({
    title:{Type:String, requried:true},
    description:{Type:String, requried:true}
})

export const todoModel = model<ITodo>("todoModel", schemaTodo)