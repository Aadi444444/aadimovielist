console.log("js console");
let data;
let grid = document.queryselector(".grid-container");

var xhttp = new XMLHttpRequest();

xhttp.onreadystagechange = function () {
    if (this.readyState == 4 && this.status == 200){

        data = JSON.parse(xhttp.reponseText);
        console.log(data);

        data.forEach(function(movie){
            let card = document.createElement("div");
            card.classList.add("card");

            let textData =
            "<div class='movie-title'>" + movie.title + "</div>" +
            "<span>" +
            "Publisher: " + movie.publisher + "<br>" +
            "Release Date: " + movie.releaseDate + "<br>" +
            "Needs Research: " +
            "</span>";

            card.innerHTNL = textData;

            if (moviepad.imgSrc) {
                card.style.backgroundImage = "url(" + moviepad.imgSrc + ")";
            }

            grid.appendChild(card);
        });

    }
};
 
xhttp.open("GET", "moviedata.json",true);
xhttp.send();

Form.addEventListener("submit",function(e){
    e.preventDefault();
    let title = titleInput.value;
    let publisher = devInput.value;
    let releaseData = releaseDataInput.value;
    let gifSrc = gifInput.value;
    let imgSrc = imgInput.value;
    let newObj = {
        "id":getNextId(),
        "title": title,
        "publisher":publisher,
        "releaseData":releaseData,
        "imgSrc":imgSrc,
        "gifSrc":gifSrc };
    submitData(newObj);
    form.reset();
});






