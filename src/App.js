// import React, { useState } from "react";

// function TpFacture() {
//   const [produit, setProduit] = useState({
//     nom: "",
//     marque: "",
//     prix: 0,
//     quantite: 0,
//   });
  
//   const [panier, setPanier] = useState([]);
//   const [TotalApayer, setTotalApayer] = useState(0);

//   const produitsDisponibles = [
//     { nom: "produit1", prix: 10, marque: "marque1" },
//     { nom: "produit2", prix: 200, marque: "marque2" },
//     { nom: "produit3", prix: 90, marque: "marque3" },
//   ];

//   const getProduit = (event) => {
//     const produitSelectionnee = produitsDisponibles.find(
//       (p) => p.nom === event.target.value
//     );

//     setProduit(produitSelectionnee);
//   };

//   const getQuantite = (event) => {
//     setProduit({
//       ...produit,
//       quantite: event.target.value,
//     });
//   };

//   const ajouter = () => {
//     if (
//       produit.nom !== "" &&
//       produit.marque !== "" &&
//       produit.prix > 0 &&
//       produit.quantite > 0
//     ) {
//       setPanier([...panier, produit]);      
//       setTotalApayer(TotalApayer + produit.prix * produit.quantite);

//       //vider les champs
//       setProduit({
//         nom: "",
//         marque: "",
//         prix: 0,
//         quantite: 0,
//       });
//     }
//   };

//   return (
//     <div>
//       <table>
//         <tr>
//           <td>Produit</td>
//           <td>
//             <select name="nomproduit" onChange={getProduit}>
//               {produitsDisponibles.map((p) => {
//                 return <option>{p.nom}</option>;
//               })}
//             </select>
//           </td>
//         </tr>
//         <tr>
//           <td>Marque</td>
//           <td>
//             <input type="text" value={produit.marque} readOnly />
//           </td>
//         </tr>
//         <tr>
//           <td>Prix</td>
//           <td>
//             <input type="text" value={produit.prix} readOnly />
//           </td>
//         </tr>
//         <tr>
//           <td>Quantite</td>
//           <td>
//             <input type="text" value={produit.quantite} onChange={getQuantite} />
//           </td>
//         </tr>
//         <tr>
//           <td></td>
//           <td>
//             <input type="button" value="Ajouter" onClick={ajouter} />
//           </td>
//         </tr>
//       </table>

//       <h1>Panier</h1>
//       <table>
//         <tr>
//           <th>Produit</th>
//           <th>Marque</th>
//           <th>Prix</th>
//           <th>Quantite</th>
//           <th>Total</th>
//         </tr>
//         {panier.map((prod) => {
//           return (
//             <tr>
//               <td>{prod.nom}</td>
//               <td>{prod.marque}</td>
//               <td>{prod.prix}</td>
//               <td>{prod.quantite}</td>
//               <td>{prod.prix * prod.quantite}</td>
//             </tr>
//           );
//         })}
//       </table>
//       <h2>Total à payer: {TotalApayer}</h2>
//     </div>
//   );
// }

// export default TpFacture;

//! WITH CLASSES 

import React,{Component} from "react";
import './App.css'

class TpFacture extends React.Component{
  constructor(props){
    super(props)

this.state={
//utilisé pour créer un produit afin de l'ajouter dans le tableau panier
produit:{
nom:'',
marque:'',
prix:0,
quantite:0
},
//permet d'enregister les produit acheté
panier:[],
TotalApayer:0

}

this.produitsDisponibles=[
{nom:'ps5',prix:5000,marque:'sony'},
{nom:'phone',prix:11145,marque:'oppo'},
{nom:'tv',prix:7000,marque:'LG'}
]
}

getProduit = (event) => {
//chercher le produits dont le nom est sélectionnée
const value = event.target.value ; //phone
console.log(value);
const produitSelectionnee= this.produitsDisponibles.find((p) => p.nom == value);
/*remarque :la fonction find retourne le premier object trouvé
alors que filter retroune un tableau d'objet meme s'il trouve un seul objet
const listeproduitTrouve=this.produitsDisponibles.filter((p)=>p.nom==event.target.value);

*/


console.log(produitSelectionnee)
//initialser le prix et la marque du produit selectionné dans l'objet produit du state
this.setState({
produit : produitSelectionnee
})
}


getQuantite=(event)=>{
  const value = event.target.value
  this.setState({
    produit:{
      ...this.state.produit, 
      quantite:value
    } 
  })
}


ajouter = () => {
if(this.state.produit.nom!='' && this.state.produit.marque!='' && this.state.produit.prix>0 && this.state.produit.quantite>0)
{
/*
Remarque :
au lieu d'appeler à chaque fois les attribut du state avec this.state.
on peut sauvegarder les attributs dans des variable local comme:
const {produit , TotalApayer,....}=this.state
maintenent on peut travailler avec produit. et TotalApayer directement

*/
this.setState({
//ajoute le produit achété au panier
panier:[...this.state.panier,this.state.produit],

//initialiser l'objet produit du state afind 'ajouter un autre produit
TotalApayer:this.state.TotalApayer+this.state.produit.prix*this.state.produit.quantite, 

produit:{ nom:'',
marque:'',
prix:0,
quantite:0
},
})
}
}


render(){
return(<div className="container">
<table>
<tr>
<td>Produit</td>
<td>
<select name="nomproduit" onChange={this.getProduit}>
{this.produitsDisponibles.map((p)=>{
return <option>{p.nom}</option>
})}
</select>
</td>
</tr>
<tr>
<td>Marque</td>
<td><input type="text" value={this.state.produit.marque}/></td>
</tr>
<tr>
<td>Prix</td>
<td><input type="text" value={this.state.produit.prix}/></td>
</tr>
<tr>
<td>Quantite</td>
<td><input type="text" value={this.state.produit.quantite} onChange={this.getQuantite}/></td>
</tr>

<tr>
<td></td>
<td><input type="button" value="Ajouter" onClick={this.ajouter}/></td>
</tr>
</table>

<h1>Panier</h1>
<table>
<tr>
<th>num</th>
<th>Produit</th>
<th>Marque</th>
<th>Prix</th>
<th>Quantite</th>
<th>Total</th>
</tr>
{
this.state.panier.map((prod,position)=>{
return(<tr>
<td>{position+1}</td>
<td>{prod.nom}</td>
<td>{prod.marque}</td>
<td>{prod.prix}</td>
<td>{prod.quantite}</td>
<td>{prod.prix*prod.quantite}</td>

</tr>)
})
}
</table>
<h2>Total à payer: {this.state.TotalApayer}</h2>
</div>)
}

}
export default TpFacture
