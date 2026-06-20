const products = [

{
name:"Essence Mascara Lash Princess",
image:"C:\\Users\\DELL\\Downloads\\m1.webp",
desc:"Premium mascara for long and beautiful lashes.",
price:"$10"
},

{
name:"Eyeshadow Palette with Mirror",
image:"C:\\Users\\DELL\\Downloads\\m2.jpg",
desc:"Beautiful eyeshadow palette for daily makeup.",
price:"$15"
},

{
name:"Powder Canister",
image:"C:\\Users\\DELL\\Downloads\\m3.jpg",
desc:"Soft face powder for smooth skin.",
price:"$8"
},

{
name:"Red Lipstick",
image:"C:\\Users\\DELL\\Downloads\\m4.webp",
desc:"Classic red lipstick with long-lasting finish.",
price:"$12"
},

{
name:"Red Nail Polish",
image:"C:\\Users\\DELL\\Downloads\\m5.jpg",
desc:"Elegant red nail polish.",
price:"$7"
},

{
name:"Calvin Klein CK One",
image:"C:\\Users\\DELL\\Downloads\\m6.jpg",
desc:"Fresh unisex fragrance.",
price:"$60"
},

{
name:"Chanel Coco Noir Eau De",
image:"C:\\Users\\DELL\\Downloads\\m7.jpg",
desc:"Luxury perfume for women.",
price:"$120"
},

{
name:"Dior J'adore",
image:"C:\\Users\\DELL\\Downloads\\m8.jpg",
desc:"Elegant floral fragrance.",
price:"$140"
},

{
name:"Dolce Shine Eau de",
image:"C:\\Users\\DELL\\Downloads\\m9.webp",
desc:"Refreshing perfume.",
price:"$95"
},

{
name:"Gucci Bloom Eau de",
image:"C:\\Users\\DELL\\Downloads\\m10.jpg",
desc:"Luxury floral fragrance.",
price:"$130"
},

{
name:"Annibale Colombo Bed",
image:"C:\\Users\\DELL\\Downloads\\m11.webp",
desc:"Premium wooden bed.",
price:"$900"
},

{
name:"Annibale Colombo Sofa",
image:"C:\\Users\\DELL\\Downloads\\m12.jpg",
desc:"Comfortable luxury sofa.",
price:"$1100"
},

{
name:"Bedside Table African Cherry",
image:"C:\\Users\\DELL\\Downloads\\m13.webp",
desc:"Elegant bedside table.",
price:"$250"
},

{
name:"Knoll Saarinen Executive Conference Chair",
image:"C:\\Users\\DELL\\Downloads\\m14.jpg",
desc:"Executive office chair.",
price:"$700"
},

{
name:"Wooden Bathroom Sink With Mirror",
image:"C:\\Users\\DELL\\Downloads\\m15.jpg",
desc:"Modern bathroom furniture.",
price:"$500"
},

{
name:"Apple",
image:"C:\\Users\\DELL\\Downloads\\m16.jpg",
desc:"Fresh red apples.",
price:"$3"
},

{
name:"Beef Steak",
image:"C:\\Users\\DELL\\Downloads\\m17.jpg",
desc:"Premium beef steak.",
price:"$18"
},

{
name:"Cat Food",
image:"C:\\Users\\DELL\\Downloads\\m18.jpg",
desc:"Healthy cat food.",
price:"$12"
},

{
name:"Chicken Meat",
image:"C:\\Users\\DELL\\Downloads\\m19.jpg",
desc:"Fresh chicken meat.",
price:"$9"
},

{
name:"Cooking Oil",
image:"C:\\Users\\DELL\\Downloads\\m20.jpg",
desc:"Pure cooking oil.",
price:"$5"
},

{
name:"Cucumber",
image:"C:\\Users\\DELL\\Downloads\\m21.jpg",
desc:"Fresh cucumber.",
price:"$2"
},

{
name:"Dog Food",
image:"C:\\Users\\DELL\\Downloads\\m22.jpg",
desc:"Nutritious dog food.",
price:"$15"
},

{
name:"Eggs",
image:"C:\\Users\\DELL\\Downloads\\m23.jpg",
desc:"Farm fresh eggs.",
price:"$4"
},

{
name:"Fish Steak",
image:"C:\\Users\\DELL\\Downloads\\m24.jpg",
desc:"Fresh fish steak.",
price:"$14"
},

{
name:"Green Bell Pepper",
image:"C:\\Users\\DELL\\Downloads\\m25.jpg",
desc:"Fresh green peppers.",
price:"$3"
},

{
name:"Green Chili Pepper",
image:"C:\\Users\\DELL\\Downloads\\m26.jpg",
desc:"Spicy green chilies.",
price:"$2"
},

{
name:"Honey Jar",
image:"C:\\Users\\DELL\\Downloads\\m27.jpg",
desc:"Natural organic honey.",
price:"$8"
},

{
name:"Ice Cream",
image:"C:\\Users\\DELL\\Downloads\\m28.jpg",
desc:"Creamy vanilla ice cream.",
price:"$6"
},

{
name:"Juice",
image:"C:\\Users\\DELL\\Downloads\\m29.jpg",
desc:"Fresh fruit juice.",
price:"$4"
},

{
name:"Kiwi",
image:"C:\\Users\\DELL\\Downloads\\m30.jpg",
desc:"Fresh kiwi fruit.",
price:"$5"
}

];

const container = document.getElementById("products");

function displayProducts(items){

container.innerHTML="";

items.forEach(product=>{

container.innerHTML+=`
<div class="product-card">

<div class="image-box">
<img src="${product.image}">
</div>

<div class="info">
<h2>${product.name}</h2>
<p>${product.desc}</p>
<div class="price">${product.price}</div>
</div>

</div>
`;

});

}

displayProducts(products);

document.getElementById("search").addEventListener("keyup",function(){

let value=this.value.toLowerCase();

let filtered=products.filter(item=>
item.name.toLowerCase().includes(value)
);

displayProducts(filtered);

});