export const register = (req,res)=>{
      const {name, email, password} = req.body;
      console.log(name, email, password);
      res.status(200).json({
            success: true, 
            message : "User Registered Successfully"
      })
}

export const login = (req, res)=>{
      const {email, password} = req.body;
      console.log(email, password);
      
      res.status(200).json({
            success: true,
            message: "User Logged in Successfully"
      })
}