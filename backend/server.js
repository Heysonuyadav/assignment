import app from './src/app.js';
import connetDB from './src/db/db.js';

connetDB();

app.listen(3000,()=>{
    console.log('Server is runing on port 3000');

})