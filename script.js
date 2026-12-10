let bookList = [
    {
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        price: 12,
        category: "Fiction"
    },
    {
        title: "1984",
        author: "George Orwell",
        price: 23,
        category: "Fiction"
    },
    {
        title: "The Alchemist",
        author: "Paulo Coelho",
        price: 23,
        category: "Fiction"
    },
    {
        title: "A Brief History of Time",
        author: "Stephen Hawking",
        price: 56,
        category: "Science"
    },
    {
        title: "The Selfish Gene",
        author: "Richard Dawkins",
        price: 56,
        category: "Science"
    },
    {
        title: "Cosmos",
        author: "Carl Sagan",
        price: 67,
        category: "Science"
    },
    {
        title: "Sapiens: A Brief History of Humankind",
        author: "Yuval Noah Harari",
        price: 45,
        category: "History"
    },
    {
        title: "The Diary of a Young Girl",
        author: "Anne Frank",
        price: 56,
        category: "History"
    },
    {
        title: "The Art of War",
        author: "Sun Tzu",
        price: 67,
        category: "History"
    },
    {
        title: "Atomic Habits",
        author: "James Clear",
        price: 67,
        category: "Other"
    }
];

let index = -1;
const bookTableBody = document.getElementById("table_body")
const bookFrom = document.getElementById("bookForm")
function renderTable(){
    bookTableBody.innerHTML = bookList.map((book,index)=>{
        let num = index + 1;
        return `
        <tr key=${index}>
            <td>${num}</td>
            <td>${book.title}</td>
            <td>${book.author}</td>
            <td>${book.price}</td>
            <td>${book.category}</td>
            <td class="btnAction">
                <button class="edit" data-index="${index}"><i class="fa-solid fa-pen"></i></button>
                <button class="delete" data-index="${index}"><i class="fa-solid fa-trash-can"></i></button>
            </td>
        </tr>
        `
    }).join("");
}

function handleAddBook(title,author,price,category){
    bookList.push({
        title : title,
        author : author,
        price : price,
        category : category
    })
    index = -1;
    bookFrom.reset();
    document.getElementById("title").focus();
    renderTable();
}

bookTableBody.addEventListener("click", (event) => {
    if (event.target.closest(".edit")) {
        index = event.target.closest(".edit").dataset.index;
        let book = bookList[index];
        document.getElementById("title").value = book.title;
        document.getElementById("author").value = book.author;
        document.getElementById("price").value = book.price;
        document.getElementById("category").value = book.category;
        document.getElementById("btnSubmit").textContent = "Edit Book"
    }
});

function handleEditBook(title,author,price,category){
    bookList[index].title = title
    bookList[index].author = author
    bookList[index].price = price
    bookList[index].category = category

    index = -1;
    bookFrom.reset();
    document.getElementById("btnSubmit").textContent = "Add Book"
    renderTable();
}

bookTableBody.addEventListener("click",(event)=>{
    if(event.target.closest(".delete")){
        index = Number(event.target.closest(".delete").dataset.index);
        bookList = bookList.filter((book,i)=> i !== index);
        index = -1;
        renderTable();
    }
})

bookFrom.addEventListener("submit",function (event){
    event.preventDefault();
    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const price = document.getElementById("price").value;
    const category = document.getElementById("category").value;

    if( index == -1 ){
        handleAddBook(title,author,price,category)
    }else{
        handleEditBook(title,author,price,category)
    }
})

renderTable();

