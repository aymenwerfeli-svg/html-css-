nom=document.getElementById("nom");
prenom=document.getElementById("prenom");
sexe=document.getElementsByName("sexe");
ville=document.getElementById("ville");
emmploi=document.getElementById("emploi");
phrase=document.getElementById("phrase");
dateN=document.getElementById("date");
function afficher(){
DocumentFragment.queryselectorAll(".error"). foreach((e)=>e.textcontent="");
let ok=true;
if (nom.value.trim()=="")
    {
    ok=false;
    console.log(nom.parenElement.queryselectorAll(".error"));
    nom.parenElement.queryselector(".error").textContent="veuillez saisirvotre nom "}

    if (prenom.value.trim()==""){
    ok=false;
prenom.parenElement.queryselector(".error".textContent="veuillez saisir votre prenom")}
    if (!sexe[0].parenElement.queryselectorAll(".error".textContent="veuillez cocher votre sexe"))
{
   
     if  (! sexe[0].checked && ! sexe[1].checked) 
    ok=false;
sexe[0].parenElement.queryselector(".error").textContent="veuillez entrez votre sexe"}
     if (ville.selectedindex==0)
  {ok=false
    ville.parenElement.queryselector(".error").textContent="veuillez choisir une ville"
    if(dateN.value="")
    {ok=false
        dateN.parenElement.queryselector('.error').textContent="veuillez introduire une date de naissance"
    }
  }
  if (calculAge()<18)
  {ok=false
    dateN.parenElement.queryselector('.error').textContent="vous devez avoir un age "
  }
}
if(ok==true)
{let msg=""
    if (sexe[0].checked)
        (msg=msg+"monseiur"}
    else
    {msg=msg+"madame"}
    msg=$(nom.value) $(prenom.value) vous etes né le $(dateN.value) 
}
function calculAge(){
let dn=new date(dateN.value)
let age=Math.floor((dj-dn)/(1000*3600*24*365))
return age 
}
