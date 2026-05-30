import { User } from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";
import {asyncHandler} from "../utils/asyncHandler.js";

const registerUser=asyncHandler( async(req, res) => {
   
   console.log("Controller hit hua");
   const {fullName, email, username, password}= req.body
   console.log("email :", email);

// if(fullName==""){
//    throw new ApiError(400, "fullName is required")
// }

if (
    [fullName, email, username, password].some((field) =>
        field?.trim() === ""
    )
) {
    // throw error
    throw new ApiError(400, "All fields are required")
}

const existedUser= User.findOne({
   $or :[{username },{email}]
})
   if(existedUser){
      throw new ApiError(409, "User with email or username exist alerady")
   }


   

})
export {registerUser}