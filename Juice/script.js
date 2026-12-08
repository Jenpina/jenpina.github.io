const business = {

name: "Jenny",
company: "Jenny's Juice",
specialty: "Fresh Fruit Juices",
product: "12 oz Juice Bottles"

};

if(document.getElementById("ownerInfo")){

document.getElementById("ownerInfo").innerHTML =

`
<h4>${business.name}</h4>
<p>Company: ${business.company}</p>
<p>Specialty: ${business.specialty}</p>
<p>Product: ${business.product}</p>
`;

}

if(document.getElementById("contactForm")){

document.getElementById("contactForm")
.addEventListener("submit", function(e){

let name = document.getElementById("name").value;

if(name.length < 2){

alert("Please enter a valid name");
e.preventDefault();

}

sessionStorage.setItem("customerName", name);

});

}

let customer =
sessionStorage.getItem("customerName");

if(customer && document.getElementById("welcome")){

document.getElementById("welcome").innerHTML =
"Welcome back " + customer + "!";

}