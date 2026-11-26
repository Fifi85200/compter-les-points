nombreJoueurs = 4
joueurs = []
scoresAvant = []
scoresApres = []
scoresPartie = []
scores = [];

couleur1 = '<td class = "dernier" >'
couleur2 = '<td class = "premier" >'
couleur3 = '<td>'
couleurScoreAvant = [];
couleurScoreApres = [];

function preciserNombreJoueurs(){
    document.getElementById('bloccreation').style.display = 'block';
    text = '<option value=1>1</option><option value=2>2</option><option value=3>3</option><option value=4>4</option>'
    text = text +'<option value=5>5</option><option value=6>6</option><option value=7>7</option><option value=8>8</option>'
    text = text + '<option value=9>9</option><option value=10>10</option><option value=11>11</option><option value=12>12</option>'
    document.getElementById('tourdetable1').innerHTML = text

}


function capterNomsJoueurs(){
    nombreJoueursStr= document.getElementById('tourdetable1').value ;
    nombreJoueurs = parseInt(nombreJoueursStr);
    construireListe(nombreJoueurs);
    document.getElementById('blocjeu').style.display = 'block';
    afficherScores();
    document.getElementById('bloctourdetable').style.display = 'none';

    document.getElementById('bloctourdetable2').style.display = 'none';
    document.getElementById('commentairespartielibre').style.display = 'none';
    


}

function construireListe(nombreJoueurs){
    for (i=0;i<nombreJoueurs;i=i+1 ){
        a = prompt("nom du joueur"+(i+1),"joueur "+(i+1));
        joueurs.push(a);
        scores.push(0);
        scoresAvant.push(0);
        couleurScoreAvant.push(couleur1);
        scoresApres.push(0);
        couleurScoreApres.push(couleur1);
        scoresPartie.push(0);

    }
    
    
}

function afficherScores(){

    
    
    
    html ="<tr><td>&nbsp;table joueurs&nbsp;</td><td>Avant</td><td>score partie</td><td>Après</td></tr>";
    for (i=0;i<nombreJoueurs;i=i+1){
        html=html+'<tr><td>'+joueurs[i]+'</td>'+couleurScoreAvant[i]+scoresAvant[i]+'</td><td>'+scoresPartie[i]+'</td>'+couleurScoreApres[i]+scoresApres[i]+'</td></tr>';

    }   
    document.getElementById('score').innerHTML = html
    console.log(html);

    for (i=0;i<nombreJoueurs;i=i+1){
        mot = 'pointsjoueur'+(i+1);
        document.getElementById(mot).value = "";

    }

    for (i=nombreJoueurs+1;i<13;i=i+1){
        document.getElementById('nbrepointjoueur'+i).style.display = 'none';
    
    }

}

function miseAJour(){
    

    
    scoresPartie = [];
    for (i=0;i<nombreJoueurs;i=i+1){
        mot = 'pointsjoueur'+(i+1);
        nombrePointsJoueurStr = document.getElementById(mot).value ;
        nombrePointsJoueur = parseInt(nombrePointsJoueurStr);
        scoresPartie.push(nombrePointsJoueur);

    }
    for (i=0;i<nombreJoueurs;i=i+1){
        scoresAvant[i] = scoresApres[i];
        scoresApres[i] = scoresAvant[i]+scoresPartie[i];
        
    }

    couleur = recherchemM(scoresApres);
    console.log('couleur -> ',couleur);
    couleurScoreAvant = couleurScoreApres;
    couleurScoreApres = couleur;
    console.log('couleurScoreAvant',couleurScoreAvant);
    console.log('couleurScoreApres',couleurScoreApres);
    

    afficherScores();

    
}

function recherchemM(l1){
    nbreJ = l1.length;
    min = l1[0];
    Max = l1[0];
    classement = [];
    for (i=1; i< nbreJ; i=i+1){
        if (l1[i]< min){
            min = l1[i];
        }
        if ( Max < l1[i]){
            Max = l1[i];
        }
    }
    for (i=0 ; i< nbreJ ; i=i+1){
        if ( l1[i] == min){
            classement.push(couleur1);
        } else if ( l1[i] == Max){
            classement.push(couleur2);
        } else {
            classement.push(couleur3);
        }
    }
    return classement
}

