const express = require("express");
const app = express();

const BookStore = [
    { id: 1, name: "Harry Potter", author: "DevFlux" },
    { id: 2, name: "Friends", author: "Vikas" },
    { id: 3, name: "Nexus", author: "Rohit" },
    { id: 4, name: "DSA", author: "Maharaj" },
    { id: 5, name: "Prem Kahani", author: "Rohan" }
]

app.use(express.json());

// app.use("/user",(req,res)=>{       

//     res.send(BookStore);
// })

app.use((req,res,next)=>{
    const token = "Ankit";
    if(token == "Ankit"){
        console.log("verification successfull");
        next();

    }else{
        res.status(401).send("Invalid user");
    }
})
app.get("/Books",(req,res,next)=>{
    res.status(200).send(BookStore);
})

app.get("/user/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const book = BookStore.find(info => info.id === id)
    res.send(book);
})

app.post("/user", (req, res) => {

    const { id, name, author } = req.body;

    const newBook = {
        id,
        name,
        author
    };

    BookStore.push(newBook);

    res.status(201).send({
        message: "Book added successfully",
        data: newBook
    });
});

app.put("/user/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const updatedBooks = BookStore.map(book => {
        if (book.id === id) {
            return {
                id,
                name: req.body.name,
                author: req.body.author
            };
        }
        return book;
    });

    res.send(updatedBooks);
});

app.patch("/user/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const { name } = req.body;
    const book = BookStore.map((info) => {
        if (info.id === id) {
            return { ...info, name: name };
        }
        return info;
    })
    res.send(book);
})
app.delete("/user/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const Books = BookStore.filter((info) => info.id !== id);
    res.send(Books);
})

app.use("/contact", (req, res) => {
    res.send("This is my contact page");
})
app.listen(4000, () => {
    console.log("Listening at post no. 4000");
})