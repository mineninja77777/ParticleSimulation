namespace userconfig {
    export const ARCADE_SCREEN_WIDTH = 128;
    export const ARCADE_SCREEN_HEIGHT = 128;
}

let screenImage: Image = image.create(scene.screenWidth(), scene.screenHeight());
scene.setBackgroundImage(screenImage);

interface Material {
    colour: number;
    ruleset: Rule[]; // ordered list of rules, top takes priority
}

interface Rule { // movement if that square is not occupied
    xoffset: number;
    yoffset: number;
}

let materials: Material[] = [
    {
        colour: 5, 
        ruleset: [{ xoffset: 0, yoffset: 1 }, { xoffset: -1, yoffset: 1 }, { xoffset: 1, yoffset: 1 }]
    },
    {
        colour: 8,
        ruleset: [{ xoffset: 0, yoffset: 1 }, { xoffset: -1, yoffset: 1 }, { xoffset: 1, yoffset: 1 }, { xoffset: 1, yoffset: 0 }, { xoffset: -1, yoffset: 0 }]
    },
    {
        colour: 3,
        ruleset: [{ xoffset: 1, yoffset: 0 }, { xoffset: 0, yoffset: 1 }, { xoffset: 0, yoffset: -1 }]
    },
    {
        colour: 4,
        ruleset: [{ xoffset: -1, yoffset: 0 }, { xoffset: 0, yoffset: -1 }, { xoffset: 0, yoffset: 1 }]
    },
    {
        colour: 6,
        ruleset: [{ xoffset: 0, yoffset: -1 }, { xoffset: 1, yoffset: -1 }, { xoffset: -1, yoffset: -1 }]
    },
    {
        colour: 9,
        ruleset: [{ xoffset: 0, yoffset: 1 }, { xoffset: -1, yoffset: -1 }, { xoffset: -1, yoffset: 1 }]
    }
];

let selectedMaterial: number = 0; // index in materials



game.onUpdateInterval(10, () => {

    // not the best way of selection, but a simple one
    if(browserEvents.One.isPressed()) {
        selectedMaterial = 0;
    } else if (browserEvents.Two.isPressed()) {
        selectedMaterial = 1;
    } else if (browserEvents.Three.isPressed()) {
        selectedMaterial = 2;
    } else if (browserEvents.Four.isPressed()) {
        selectedMaterial = 3;
    } else if (browserEvents.Five.isPressed()) {
        selectedMaterial = 4;
    } else if (browserEvents.Six.isPressed()) {
        selectedMaterial = 5;
    }


    let futureScreen: Image = screenImage.clone(); // to ensure that the current screen cannot update a single particle multiple times
    for(let i = 0; i < scene.screenWidth(); i++){
        for (let j = scene.screenHeight()-1; j >= 0; j--) {
            let mat = materials.find((value: Material) => (screenImage.getPixel(i, j) == value.colour));
            if (!mat) { continue; }

            for (let r = 0; r < mat.ruleset.length; r++) {
                let rule = mat.ruleset[r];
                if (futureScreen.getPixel(i + rule.xoffset, j + rule.yoffset) == 0 && i + rule.xoffset >= 0 && i + rule.xoffset < scene.screenWidth() && j + rule.yoffset >= 0 && j + rule.yoffset < scene.screenHeight()){
                    futureScreen.setPixel(i,j,0);
                    futureScreen.setPixel(i + rule.xoffset, j + rule.yoffset, mat.colour);
                    break;
                }
            }
        }
    }
    screenImage = futureScreen;
    scene.setBackgroundImage(screenImage);


    if (browserEvents.MouseAny.isPressed()) {
        screenImage.setPixel(browserEvents.mouseX(), browserEvents.mouseY(), materials[selectedMaterial].colour);
    }
})