import { morte, crea_morte, muovi_morte, animazione, anima_morte, frena, carica_morte, ss_morte } from "../morte.js";
import { Y_TERRENO, terreno, cassa, crea_terreno, crea_collisione_terreno, crea_camera, crea_cantiere, muro_sx, muro_dx, 
    crea_piattaforma, crea_muletto, crea_mulettoalto, crea_piano, crea_cassa, crea_cassafissa, crea_piattaformamobile, muovi_piattaforma,
    crea_piattaformamobilex, muovi_piattaformax, carica_livello,
    crea_piattaformacadente, caduta, muovi_piattaformacadente, mulettoalto, crea_piuma} from "../livello.js";

const X_CASSA = [2300];
const Y_CASSA = [810];

const X_TERRENO = [1000, 2050, 2550, 3210, 3535, 4035, 4695];
const Y_TERRENI = [900, 1100, 1150, 900, 1075, 1125, 875];
const L_TERRENO = [2000, 100, 900, 550, 100, 900, 420];

const X_PIATTAFORMA = [4000];
const Y_PIATTAFORMA = [450]; 

const FPS_FISICA = 300;

function preload(s) {
    carica_livello(s);
    carica_morte(s);

}

 function create(s) {
    crea_terreno(s, X_TERRENO, Y_TERRENI, L_TERRENO);
    crea_morte(s, ss_morte, terreno, Y_TERRENO);
    crea_collisione_terreno(s);
    crea_camera(s);
    
    crea_cassa(s, X_CASSA, Y_CASSA);
    PP.game.set_physics_fps(s, FPS_FISICA);
    crea_piattaforma (s, X_PIATTAFORMA, Y_PIATTAFORMA);

}

function update(s) {
    muovi_morte(s);
    anima_morte();
}

function destroy(s) {}

PP.scenes.add ("cantiere", preload, create, update, destroy);