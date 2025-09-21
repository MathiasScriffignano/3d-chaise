const lenis = new Lenis ();
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((time) => {
    lenis.raf(time *1000);
})
gsap.ticker.lagSmoothing(0);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, 
    window.innerWidth/window.innerHeight, 
    0.1, 
    1000);

const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
});

renderer.setClearColor(0x000000, 0);
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.physicallyCorrectLights = true;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 2.5;

document.querySelector(".model").appendChild(renderer.domElement);

const ambientLight = new THREE.AmbientLight(0xffffff, 0.75);
scene.add(ambientLight);

const mainLight = new THREE.DirectionalLight(0xffffff, 7.5);
mainLight.position.set(0.5, 7.5, 2.5);
scene.add(mainLight);

const hemiLight = new THREE.HemisphereLight(0xffffff, 0xffffff, 1.5);
hemiLight.position.set(0, 0, 0);
scene.add(hemiLight);

function basicAnimate (){
    renderer.render(scene, camera);
    requestAnimationFrame(basicAnimate);
}

basicAnimate();

let model;
const loader = new THREE.GLTFLoader();
loader.load("./assets/chaire.glb", function(gltf){ // Modification du chemin
model = gltf.scene;
model.traverse((node)=>{
    if(node.isMesh){
        if(node.material){
            node.material.metalness = 2;
            node.material.roughness = 3;
            node.material.envMapIntensity = 5;
        }
        node.cashShadow = true;
        node.receiveShadow = true;
    }
})

const box = new THREE.Box3().setFromObject(model);
const center = box.getCenter(new THREE.Vector3());
model.position.sub(center);
scene.add(model);

const size = box.getSize(new THREE.Vector3());
const maxDim = Math.max(size.x, size.y, size.z);
camera.position.z = maxDim * 1.75;


model.rotation.set(0,0.5,0);

playIntialRotation();

cancelAnimationFrame(basicAnimate);
animate();
});

const floatAmplitude = 0.2;// Amplitude de la flottation
const floatSpeed = 1.5; // Vitesse de la flottation
const rotationSpeed = 0.3; // Vitesse de rotation continue
let isFloating = true;
let currentScroll = 0;

const totalScrollHeight = document.documentElement.scrollHeight - window.innerHeight;

function playIntialRotation() {
    if (model) {
        gsap.to(model.scale, {
            x: 1,
            y: 1,
            z: 1,
            duration: 1,
            ease: "power2.out",
        });
    }
}

lenis.on("scroll", (e) => {
    currentScroll = e.scroll; 
});

function animate() {
    if(model){
        if(isFloating){
            const flotOffset = Math.sin(Date.now() * 0.001 * floatSpeed) * floatAmplitude;
            model.position.y = flotOffset;
    }
    const scrollProgress =Math.min (currentScroll / totalScrollHeight);
   const baseTilt = 0.5; // Inclinaison de base en radians
   model.rotation.x = scrollProgress * Math.PI * 4; // Inclinaison en fonction du défilement
    }

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
}

const introSection = document.querySelector(".intro");
const archiveSection = document.querySelector(".archive");
const outroSection = document.querySelector(".outro");

const spliText = new SplitType(".outro-copy h2", {
    types: "lines",
    lineClass: "line",
})

spliText.lines.forEach((line) => {
    const text = line.innerHTML; // Correction : récupérez le contenu HTML de la ligne
    line.innerHTML = `<span style="display: block; transform: translateY(70px);">${text}</span>`; // Appliquez le contenu corrigé
});

ScrollTrigger.create({
    trigger: ".outro",
    start: "top center",
    onEnter: () => {
        gsap.to(".outro-copy .line span", {
            translateY: 0,
            stagger: 0.1,
            ease: "power3.out",
            duration: 1,
            force3D: true,
        });
    },
    onLeave: () => { // Effet lorsque l'utilisateur continue à défiler vers le bas
        gsap.to(".outro-copy .line span", {
            translateY: -70, // Déplacement vers le haut
            stagger: 0.1,
            ease: "power3.in",
            duration: 1,
            force3D: true,
        });
    },
    onLeaveBack: () => { // Effet lorsque l'utilisateur remonte
        gsap.to(".outro-copy .line span", {
            translateY: 70, // Retour à la position initiale
            stagger: 0.1,
            ease: "power3.in",
            duration: 1,
            force3D: true,
        });
    },
    onEnterBack: () => { // Effet lorsque l'utilisateur redescend
        gsap.to(".outro-copy .line span", {
            translateY: 0,
            stagger: 0.1,
            ease: "power3.out",
            duration: 1,
            force3D: true,
        });
    }
});

const contactLink = document.getElementById("contact-link");
const contactPopup = document.getElementById("contact-popup");
const closePopup = document.getElementById("close-popup");

contactLink.addEventListener("click", (e) => {
    e.preventDefault();
    contactPopup.classList.remove("hidden");
    gsap.to(contactPopup, {
        opacity: 1,
        scale: 1,
        duration: 0.5,
        ease: "back.out(1.7)",
        visibility: "visible"
    });
});

closePopup.addEventListener("click", () => {
    gsap.to(contactPopup, {
        opacity: 0,
        scale: 0.7,
        duration: 0.3,
        ease: "power2.in",
        onComplete: () => {
            contactPopup.classList.add("hidden");
        }
    });
});

// Prevent form submission (for demo)
document.querySelector('.contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    // Add your form submission logic here
});

