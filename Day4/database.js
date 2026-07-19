const mongoose = require('mongoose');
const User = require("./Schema/user")

async function main() {

  await mongoose.connect("mongodb+srv://ankitmodi:Ankit123@codingadda.450yu6a.mongodb.net/test");

  // Model ko create === Collection create karna(Table ko create karna)
  // Class create kari hai
  // const User = mongoose.model("user",userSchema);
  // const user1 = new User({
  //   name: "Rohit",
  //   age: 20,
  //   city: "Dwarka",
  //   gender: "Male",
  // });

  // const result = await user1.save();
  // console.log(result);
  // Document ko create kiya hai or Object ko create kiya hai
  // const user1 = new User({name:"Rohit",age:20,city:"dwarka", gender:"Male"});
  // await user1.save();

  // await User.create({name:"Mohan", city:"pakistan", age:30});


  // await User.insertMany([{name:"Ipsita", age:18},{age:25, gender:"Male"}]);


  // const ans = await User.find({});
  // console.log(ans);

  // const result = await User.find({name:"Rohit"});
  // console.log(result);

}


module.exports = main;