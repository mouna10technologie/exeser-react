import "./Carte.css"
function Carte({ image,titre,description,boutton}){
return(

<div className="divGlobale2">
    <div className="Careau">
   <img src={image} alt="image produit" width="150px" height="150px"/>
    <h1>{titre}</h1>
    <p>{description}</p>
    <button>{boutton}</button>
     </div>
    
</div>

)



}
export default Carte