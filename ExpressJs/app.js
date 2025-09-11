const express = require('express'); 

const app = express();

// app.get('/', (req, res)=>{
//       const data = {
//             name: 'John Doe',
//             age: 30,
//             city: 'New York',
//             occupation: 'Software Developer',
//             hobbies: ['Reading', 'Traveling', 'Coding']
//       }
//       res.send(data);
// })

app.get('/api/v1/users/profile', (req, res) => {
      res.status(200).json({
            success: true,
            message: 'User profile fetched successfully',
            data: {
                  name: 'John Doe',
                  age: 30,
                  email: 'text@123'
      }})
});

app.get('/api/v1/product/:productId/comment/:commentId', (req, res) =>{

      // const Id = req.params.productId;
      const {productId, commentId} = req.params; // object destructuring
      console.log(commentId,productId);

      const product = {
            id: 1,
            name: 'Sample Product',
            price: 99.99,
            description: 'This is a sample product description.'
      }
      res.status(200).json({
            success: true,
            product, 
      })
      
 })




app.listen(3000, () => {
      console.log('Server is running on port 3000');
      
});