nombreJoueurs = 2
joueurs = ["NOUS","EUX"]
archive = [[0,0,0,0]]
nous = [0] 
eux = [0]
litige = []
nombreParties = 1
couleur1 = '<td class = "dernier" >'
couleur2 = '<td class = "premier" >'
couleur3 = '<td>'
couleurNous = [couleur2]
couleurEux = [couleur2]
function creer(){
    
    document.getElementById('blocjeu').style.visibility = 'visible';
    afficherArchive(); 
    equipeBelote();
    equipeQUiPrend();   
    document.getElementById('pointsNOUS').value = "";
    document.getElementById('pointsEUX').value = "";
       
    document.getElementById('pointsannonceNOUS').value = "0";
    document.getElementById('pointsannonceEUX').value = "0";    
}

function gererDernierePartie(){

    memoriserDernierePartie();
    analyserMemorisation(archive, validite , nombreParties);
    afficherArchive(archive,nombreParties);

}

function memoriserDernierePartie(){
 
    archive.push([0,0,0,0]);

    preneurStr = document.getElementById('preneur').value ;
    archive[nombreParties][0] = parseInt(preneurStr);

    BeloteStr = document.getElementById('belote').value ;
    archive[nombreParties][1] = parseInt(BeloteStr);
    equipeBelote();

    nombrePointsNOUSStr = document.getElementById('pointsNOUS').value ;
    nombrePointsNOUS = parseInt(nombrePointsNOUSStr);
    nombrePointsEUXStr = document.getElementById('pointsEUX').value ;
    nombrePointsEUX = parseInt(nombrePointsEUXStr);

    nombrePointsAnnonceNOUSStr = document.getElementById('pointsannonceNOUS').value ;
    nombrePointsAnnonceNOUS = parseInt(nombrePointsAnnonceNOUSStr);
    console.log("fait "+nombrePointsAnnonceNOUS);
    nombrePointsAnnonceEUXStr = document.getElementById('pointsannonceEUX').value ;
    nombrePointsAnnonceEUX = parseInt(nombrePointsAnnonceEUXStr);

    validite = 1 ;

    if ((nombrePointsNOUSStr == "" & nombrePointsEUXStr == "")||(nombrePointsNOUSStr != "" & nombrePointsEUXStr != "" & nombrePointsNOUS+nombrePointsEUX != 162)||(nombrePointsNOUS <0 )|| (nombrePointsNOUS > 162 )|| (nombrePointsEUX <0 )|| (nombrePointsEUX > 162)){
        validite = 0 ;
        archive[nombreParties][2] = 0;
        archive[nombreParties][3] = 0;
        nombreParties = nombreParties + 1 ;
    }

    if ( validite == 1){       
        if (nombrePointsNOUSStr != "" & nombrePointsEUXStr == ""){
            nombrePointsEUX = 162 - nombrePointsNOUS;
            nombrePointsNOUS = nombrePointsNOUS;
        }
        if (nombrePointsNOUSStr == "" & nombrePointsEUXStr != ""){
            nombrePointsNOUS = 162 - nombrePointsEUX;
            nombrePointsEUX = nombrePointsEUX;
        }
        archive[nombreParties][2] = nombrePointsNOUS;
        archive[nombreParties][3] = nombrePointsEUX;

        archive[nombreParties][4] = nombrePointsAnnonceNOUS;
        archive[nombreParties][5] = nombrePointsAnnonceEUX;
        console.log("PANous -> "+archive[nombreParties][4]);

        //archive[nombreParties][2] = nombrePointsNOUS
        //archive[nombreParties][3] = nombrePointsEUX


        nombreParties = nombreParties + 1 ;
    }
    document.getElementById('pointsNOUS').value = "";
    document.getElementById('pointsEUX').value = "";
    document.getElementById('pointsannonceNOUS').value = "0";
    document.getElementById('pointsannonceEUX').value = "0";
}

function distribuerBelote(p){
    belote = [0,0];
    if ( p[1]==1){
        belote = [20,0];
    }
    else if ( p[1]== -1){
        belote = [0,20]
    }
    return belote
}

function analyserMemorisation(a,v,nb){
    if ( v != 0){
        p = a[nb-1];
        b = distribuerBelote(p) ;
        if (p[2] == 0 || p[3] == 162){
            p[2] = 0 + b[0] + p[4] ;
            p[3] = 252 + b[1] + p[5] ;
        }
        else if (p[2]== 162 || p[3] == 0){
            p[2] = 252 + b[0] + p[4] ;
            p[3] = 0 + b[1] + p[5] ;
            console.log("cas bizarre -> "+p);
        }
        else {
            p[2] = p[2] + b[0] + p[4] ;
            p[3] = p[3] + b[1] + p[5] ;
        }
        console.log(" et ici ? -> "+p);
        if (p[2] < p[3] & p[0]== 1 & p[2] !=0 & p[3] != 162){
            console.log(" nouveau p -> "+p);
            p[2] = 0 + b[0] ;
            p[3] = 162 + b[1] + p[4] + p[5];
            console.log(" on passe par là ? ->"+p);
        }
        else if (p[2] > p[3] & p[0] == -1 & p[2] != 162 & p[3] != 0){
            p[2] = 162 + b[0] + p[4] + p[5] ;
            p[3] = 0 + b[1];
        }
        if (p[2] == p[3]){
            litige.push(nb-1);
        }
    }
}

function calculSommesPartiellesEnMieux(memoire,nb){
    if (nb>0){
        nous = [0];
        couleurNous = [couleur2];
        eux = [0];
        couleurEux = [couleur2];
        
        for (j = 1 ; j < nb+1 ; j = j+1){
            nous.push(nous[j-1]+memoire[j][2]);
            eux.push(eux[j-1]+memoire[j][3]);
        }
        for (j = 1 ; j < nb+1 ; j = j+1){
            couleurNous.push(couleur2);
            couleurEux.push(couleur2);
            if ( nous[j] < eux[j]){
                couleurNous[j] = couleur1;
            }
            if ( nous[j] > eux[j]){
                couleurEux[j]= couleur1
            }
        }    
    }
    return [nous,eux,couleurNous,couleurEux];
}

function gererDernierLitige(){
    longueur = litige.length;
    while ( litige.length != 0){
        numeroLitige = litige.pop();
        gererLitige(archive,numeroLitige);
    }  
}

function gererLitige(archive,numero){
    nb = numero;
    if (nb >= 1){
        p = archive[nb];
        q = archive[nb+1];
        equipeQuiAPris = q[0];
        equipeQuiAPrisAvant = p[0];
        equipeQuiAGagne = gagnant(nb+1);

        if (equipeQuiAPrisAvant*equipeQuiAGagne==-1){
            aa = archive[nb][1];
            if (aa == 1){
                beloteLitige = [20,0];
            }
            else if ( aa == -1){
                beloteLitige = [0,20];
            }
            else {
                beloteLitige = [0,0];
            }
            if ( equipeQuiAPrisAvant == 1){
                archive[nb][2]=beloteLitige[0];
                archive[nb][3]=162+beloteLitige[1]+archive[nb][4]+archive[nb][5];
            }
            else {
                archive[nb][2]=162+beloteLitige[0]+archive[nb][4]+archive[nb][5];
                archive[nb][3]=beloteLitige[1];               
            }
        }
        afficherArchive(archive,nombreParties);
    }

}

function gagnant(nb){
    p = archive[nb];
    if ( p[2] > p[3]){
        ga = 1;
    }
    else if ( p[2] < p[3]){
        ga = -1;
    }
    return ga
}

function afficherArchive(archive,nb){

    cumul = calculSommesPartiellesEnMieux(archive,nb-1);

    if (nb > 1){
        depart = 1;
    } else {
        depart = 0;
    }
    html = "<table><tr><td>partie n°</td>";
    for (j=depart;j<nb;j=j+1){
        html = html+'<td>'+j+'</td>';
    }
    html = html + '</tr><tr><td>NOUS</td>';
    for (j=depart;j<nb;j=j+1){
        html = html + '<td>'+archive[j][2]+'</td>';
    }
    html = html + '</tr><tr><td></td>';
    for (j=depart;j<nb;j=j+1){
        html = html + cumul[2][j] +cumul[0][j]+'</td>';
    }
    html = html + '</tr><tr><td>EUX</td>';
    for (j=depart;j<nb;j=j+1){
        html = html + '<td>'+archive[j][3]+'</td>';
    }
    html = html + '</tr><tr><td></td>';
    for (j=depart;j<nb;j=j+1){
        html = html + cumul[3][j]+cumul[1][j]+'</td>';
    }
    html = html + '</tr></table>'

    if (depart == 0 ){
        html = "<table><tr><td>partie n°</td><td>0</td></tr><tr><td>NOUS</td><td>0</td></tr><tr><td></td><td>0</td></tr><tr><td>EUX</td><td>0</td></tr><tr><td></td><td>0</td></tr></table>"
    }
    
    document.getElementById('historiquescore').innerHTML = html ;
}

function equipeBelote(){
    text = '<option value = 0>personne</option><option value = 1>NOUS</option><option value = -1>EUX</option>';
    document.getElementById('belote').innerHTML = text;
}

function equipeQUiPrend(){
    text = '<option value = 1>NOUS</option><option value = -1>EUX</option>';
    document.getElementById('preneur').innerHTML = text;
}

function supprimerDernierePartie(){
    archive.pop();
    nombreParties = nombreParties-1;
    afficherArchive(archive,nombreParties);
}


