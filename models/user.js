const mongoose=require("mongoose");


main().then(()=>{
    console.log("connected to database");
})
.catch((err)=>{
    console.log("error connecting to db", err);
})

async function main(params) {
 await mongoose.connect("mongodb://localhost:27017/mernstack");   
}

const userSchema=new mongoose.Schema({
    username:String,
    Address:[
        {
            _id:false,
            city:String,
            location:String,
        }
    ],
});
const User=mongoose.model("User",userSchema);
async function initDb(){
    await User.deleteMany({});
    const user=new User({
        username:"Aman Kumar",
        Address:[
            {
                city:"Delhi",
                location:"Dwarka",
            }
        ]
    })
    let result=await user.save();
    console.log(result);
}
// initDb();
