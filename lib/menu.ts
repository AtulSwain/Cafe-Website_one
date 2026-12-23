export type MenuItem={name:string;category:string;price:number;description:string;diet:string;allergens:string;featured?:boolean}
export const menu:MenuItem[]=[
{name:'Maison Cappuccino',category:'Specialty Coffee',price:220,description:'Double espresso, silky steamed milk, a little house chocolate.',diet:'Vegetarian',allergens:'Milk',featured:true},
{name:'Classic Flat White',category:'Specialty Coffee',price:240,description:'Velvety microfoam over a rich seasonal espresso.',diet:'Vegetarian',allergens:'Milk'},
{name:'Vanilla Cold Brew',category:'Specialty Coffee',price:280,description:'Slow-steeped for eighteen hours, finished with vanilla.',diet:'Vegan',allergens:'None'},
{name:'Ceremonial Matcha Latte',category:'Tea & Refreshments',price:320,description:'Stone-ground Uji matcha, whisked to order.',diet:'Vegetarian',allergens:'Milk optional'},
{name:'Butter Croissant',category:'Artisan Pâtisserie',price:180,description:'Laminated by hand; crisp outside, tender within.',diet:'Vegetarian',allergens:'Gluten, milk, egg'},
{name:'Almond Croissant',category:'Artisan Pâtisserie',price:260,description:'Twice-baked with frangipane and toasted almonds.',diet:'Vegetarian',allergens:'Gluten, milk, egg, nuts'},
{name:'Avocado Sourdough',category:'Breakfast & Brunch',price:390,description:'Whipped avocado, garden herbs, lemon on toasted sourdough.',diet:'Vegan',allergens:'Gluten'},
{name:'Truffle Mushroom Toast',category:'Breakfast & Brunch',price:420,description:'Wild mushrooms, soft herbs and a touch of truffle.',diet:'Vegetarian',allergens:'Gluten, milk'},
{name:'Belgian Chocolate Tart',category:'Signature Desserts',price:290,description:'Dark chocolate ganache in a delicate cocoa shell.',diet:'Vegetarian',allergens:'Gluten, milk, egg'},
{name:'Rose & Pistachio Financier',category:'Artisan Pâtisserie',price:240,description:'Brown butter cake, crushed pistachio, rose petals.',diet:'Vegetarian',allergens:'Egg, milk, nuts',featured:true},
{name:'Pear & Cardamom Danish',category:'Artisan Pâtisserie',price:230,description:'Ripe pear folded into flaky, fragrant pastry.',diet:'Vegetarian',allergens:'Gluten, milk'},
{name:'Seasonal Garden Bowl',category:'Breakfast & Brunch',price:450,description:'Market greens, grains, citrus and toasted seeds.',diet:'Vegan',allergens:'Sesame'}
]
export const categories=['All','Specialty Coffee','Tea & Refreshments','Artisan Pâtisserie','Breakfast & Brunch','Signature Desserts']
