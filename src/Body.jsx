import"./Body.css"
import Carte from "./Carte"
function Body() {
    return (
        <>
            <h1> C'est a vous de choisir 👍</h1>
            <p>Bienvenue sur votre destination shopping incontournable ! Que vous cherchiez les dernières tendances, des gadgets high-tech, des accessoires du quotidien ou des idées cadeaux originales, vous êtes au bon endroit. Notre boutique en ligne regorge d'offres exclusives, de promotions imbattables et de produits soigneusement sélectionnés pour répondre à tous vos besoins. Comparez, choisissez, économisez — ici, la qualité rencontre les meilleurs prix !</p>

<div className="a">
<Carte 

image="https://st2.depositphotos.com/1000128/5298/i/950/depositphotos_52982327-stock-photo-smart-tv.jpg"
titre=" smart TV"
description="Une Smart TV 
Elle intègre un système d’exploitation (Android TV, Tizen, webOS) 
Parmi ses caractéristiques : Wi-Fi intégré, port HDMI/USB 6 325 MAD"
boutton=" Acheter"
/>
<Carte
image="https://tse2.mm.bing.net/th/id/OIP.l0AhOGjWtL2Bso95gWQyLgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3"
titre=" smarte Phone"
description=""
boutton=""
/>
<Carte
image="https://th.bing.com/th/id/R.10f6123ac909715131a2be06259ebdd4?rik=2L%2bzpdOJAZHRXA&pid=ImgRaw&r=0"
titre=""
description=""
boutton=""

/>
    
    </div>
    
        </>
    )




}
export default Body