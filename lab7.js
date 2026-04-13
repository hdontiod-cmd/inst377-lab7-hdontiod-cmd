document.getElementById("Fsearch").addEventListener("submit", function(event){
    event.preventDefault();
    bookSearch();
});

function bookSearch(){
    let bookInput = document.getElementById("bsearch").value.trim();
    if(!bookInput) return;

    let bookName = bookInput.split(" ").join("+");

    let loading = document.getElementById("load");
    let table = document.getElementById("result");
    let tBody = document.getElementById("bodyResult");

    loading.style.display = "block";
    table.style.display ="none";
    tBody.innerHTML = "";

    fetch(`https://openlibrary.org/search.json?title=${bookName}`)
        .then(res => res.json())
        .then(data =>{
            loading.style.display = "none";
            table.style.display = "table";


            let books = data.docs.slice(0,10);

            books.forEach( book => {
                let row =document.createElement("tr");

                let title = document.createElement("td");
                title.textContent =book.title || "N/A";

                let author = document.createElement("td");
                author.textContent = book.author_name ? book.author_name.join(", "): "Unknown";

                row.appendChild(title);
                row.appendChild(author);
                tBody.appendChild(row);
        });
    })
    .catch(() => {
        loading.style.display ="none";
        alert("Error Fecting");
    });
}