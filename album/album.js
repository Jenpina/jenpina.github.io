function printAlbum()
{
    var title_line = "<td>" + this.title + "</td>";
    var year_line = "<td>" + this.year + "</td>";
    var songs_line = "<td>" + this.songs + "</td>";
    var genre_line = "<td>" + this.genre + "</td>";
    var label_line = "<td>" + this.label + "</td>";

    var row = "<tr>" +
                title_line +
                year_line +
                songs_line +
                genre_line +
                label_line +
              "</tr>";

    document.write(row);
}

function Album(title, year, songs, genre, label)
{
    this.title = title;
    this.year = year;
    this.songs = songs;
    this.genre = genre;
    this.label = label;

    this.printAlbum = printAlbum;
}

var album1 = new Album("Yours Truly", "2013", "12", "Pop", "Republic Records");
var album2 = new Album("My Everything", "2014", "12", "Pop", "Republic Records");
var album3 = new Album("Dangerous Woman", "2016", "15", "Pop", "Republic Records");
var album4 = new Album("Thank U, Next", "2019", "12", "Pop", "Republic Records");
var album5 = new Album("Eternal Sunshine", "2024", "13", "Pop", "Republic Records");

var albumArray = [album1, album2, album3, album4, album5];

for (var counter = 0; counter < albumArray.length; counter++)
{
    albumArray[counter].printAlbum();
}

document.write("</table>");