nom=document.getElementById("nom");
prenom=document.getElementById("prenom");
sexe=document.getElementsByName("sexe");
ville=document.getElementById("ville");
emploi=document.getElementById("emploi");
dateN=document.getElementById("dateN");
phrase=document.getElementById("phrase");

function afficher(){
document.querySelectorAll(".error").forEach((e)=>e.textContent="")//chaque erreur doit etre vide
let ok=true;
if(nom.value.trim()=="")
    {
        ok=false;
        console.log(nom.parentElement.querySelector(".error"));
        nom.parentElement.querySelector(".error").textContent="veuillez saisir le nom";
    }
if(prenom.value.trim()=="")
    {
        ok=false;
        prenom.parentElement.querySelector(".error").textContent="veuillez saisir le prenom";
    }
if (!sexe[0].checked && !sexe[1].checked){
        ok=false;
        sexe[0].parentElement.querySelector(".error").textContent="veuillez choisir le sexe";
        
    }
if(ville.selectedIndex==0)
    {
        ok=false
        ville.parentElement.querySelector(".error").textContent="veuiller choisir une ville";
    }
if(dateN.value==""){
        ok=false
        dateN.parentElement.querySelector(".error").textContent="veuiller introduire votre date de naissance";
    }
if(emploi.checked==0){
    emploi.parentElement.querySelector(".error").textContent="veuiller introduire si tu as un emploi ou non";
}
if(calculage()<18){
        ok=false;
        dateN.parentElement.querySelector(".error").textContent="vous devez avoir un age >18";
    }
if(ok==true){
        v=ville[ville.selectedIndex]
        let msg="";
        if (sexe[0].checked){
            msg=msg+"monsieur"}
        else
            msg=msg+"madame"
        msg+=`${nom.value} ${prenom.value}=vous etes né le ${dateN.value} a ${ville.value} `
        
        if(emploi.checked)
            msg+=`vous etes en emploi`;}
}
function calculage(){
        let dj=new Date()
        let dn=new Date(dateN.value)
        let age=Math.floor((dj-dn))/(1000*3600*24*365);
        return age;
    }