/*==================================================
PROJECT XJ
Happy 25th Birthday, Xiu Jin 🤍

script.js

PART 1
CORE ENGINE
==================================================*/

"use strict";

/*==================================================
GLOBAL STATE
==================================================*/

const STORAGE_KEY = "PROJECT_XJ_SAVE";

const state = {

    currentChapter: "cover",

    currentStory: 0,

    puzzleSolved: false,

    letterOpened: false,

    openedReasons: [],

    viewedJarMessages: [],

    viewedGallery: [],

    achievements: [],

    musicPlaying: false,

    musicVolume: 0.35

};


/*==================================================
DOM
==================================================*/

const openingScreen = document.getElementById("opening-screen");

const startBtn = document.getElementById("start-btn");

const bgMusic = document.getElementById("bg-music");

const musicToggle = document.getElementById("music-toggle");

const volumeSlider = document.getElementById("volume-slider");

const chapterLinks = document.querySelectorAll("#chapter-nav li");

const chapters = document.querySelectorAll(".chapter");


/*==================================================
SAVE
==================================================*/

function saveProgress(){

    localStorage.setItem(

        STORAGE_KEY,

        JSON.stringify(state)

    );

}


/*==================================================
LOAD
==================================================*/

function loadProgress(){

    const save = localStorage.getItem(STORAGE_KEY);

    if(!save) return;

    const data = JSON.parse(save);

    Object.assign(state,data);

}


/*==================================================
SHOW CHAPTER
==================================================*/

function showChapter(id){

    chapters.forEach(section=>{

        section.classList.add("hidden");

    });

    const active = document.getElementById(id);

    if(active){

        active.classList.remove("hidden");

    }

    chapterLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.dataset.target===id){

            link.classList.add("active");

        }

    });

    state.currentChapter=id;

    saveProgress();

}


/*==================================================
OPEN WEBSITE
==================================================*/

function openGift(){

    openingScreen.classList.add("fade-out");

    setTimeout(()=>{

        openingScreen.style.display="none";

    },700);

    playMusic();

    showChapter(state.currentChapter);

}


/*==================================================
MUSIC
==================================================*/

function playMusic(){

    bgMusic.volume=state.musicVolume;

    bgMusic.play();

    state.musicPlaying=true;

    musicToggle.textContent="❚❚";

    saveProgress();

}


function pauseMusic(){

    bgMusic.pause();

    state.musicPlaying=false;

    musicToggle.textContent="▶";

    saveProgress();

}


function toggleMusic(){

    if(bgMusic.paused){

        playMusic();

    }else{

        pauseMusic();

    }

}


function changeVolume(){

    state.musicVolume=Number(volumeSlider.value);

    bgMusic.volume=state.musicVolume;

    saveProgress();

}


/*==================================================
RESTORE MUSIC
==================================================*/

function restoreMusic(){

    volumeSlider.value=state.musicVolume;

    bgMusic.volume=state.musicVolume;

    if(state.musicPlaying){

        playMusic();

    }

}


/*==================================================
EVENTS
==================================================*/

startBtn.addEventListener(

    "click",

    openGift

);

musicToggle.addEventListener(

    "click",

    toggleMusic

);

volumeSlider.addEventListener(

    "input",

    changeVolume

);


/*==================================================
CHAPTER NAVIGATION
==================================================*/

chapterLinks.forEach(link=>{

    link.addEventListener("click",()=>{

        showChapter(link.dataset.target);

    });

});


/*==================================================
INIT
==================================================*/

function init(){

    loadProgress();

    restoreMusic();

    showChapter(state.currentChapter);

}

init();
/*==================================================
PART 2
STORYBOOK ENGINE
==================================================*/

/*==================================================
DOM
==================================================*/

const storybook = document.getElementById("storybook");

const prevStoryBtn = document.getElementById("prev-story");

const nextStoryBtn = document.getElementById("next-story");

const storyCounter = document.getElementById("story-counter");


/*==================================================
CREATE STORY PAGES
==================================================*/

function buildStorybook(){

    storybook.innerHTML = "";

    stories.forEach((story,index)=>{

        const page = document.createElement("div");

        page.className = "story-page";

        if(index===state.currentStory){

            page.classList.add("active");

        }

        page.dataset.index = index;

        page.innerHTML = `

            <div class="story-left">

                <div class="story-polaroid">

                    <img
                        src="${story.image}"
                        alt="${story.title}"
                    >

                    <p>${story.caption}</p>

                </div>

            </div>

            <div class="story-right">

                <span class="chapter-label">

                    ${story.chapter}

                </span>

                <h2 class="story-title">

                    ${story.title}

                </h2>

                <p class="story-quote">

                    "${story.quote}"

                </p>

                <p class="story-description">

                    ${story.description.replace(/\n/g,"<br><br>")}

                </p>

                <div class="story-number">

                    ${index+1} / ${TOTAL_STORIES}

                </div>

            </div>

        `;

        storybook.appendChild(page);

    });

    updateStoryCounter();

}


/*==================================================
UPDATE PAGE
==================================================*/

function updateStory(){

    const pages=document.querySelectorAll(".story-page");

    pages.forEach(page=>{

        page.classList.remove("active");

    });

    if(pages[state.currentStory]){

        pages[state.currentStory].classList.add("active");

    }

    updateStoryCounter();

    state.currentStory=state.currentStory;

    saveProgress();

}


/*==================================================
COUNTER
==================================================*/

function updateStoryCounter(){

    storyCounter.textContent=

    `${state.currentStory+1} / ${TOTAL_STORIES}`;

}


/*==================================================
NEXT PAGE
==================================================*/

function nextStory(){

    if(state.currentStory<TOTAL_STORIES-1){

        state.currentStory++;

        updateStory();

    }

    else{

        showChapter("puzzleIntro");

    }

}


/*==================================================
PREVIOUS PAGE
==================================================*/

function previousStory(){

    if(state.currentStory>0){

        state.currentStory--;

        updateStory();

    }

}


/*==================================================
BUTTONS
==================================================*/

nextStoryBtn.addEventListener(

    "click",

    nextStory

);

prevStoryBtn.addEventListener(

    "click",

    previousStory

);


/*==================================================
KEYBOARD
==================================================*/

document.addEventListener(

    "keydown",

    e=>{

        if(state.currentChapter!=="story") return;

        if(e.key==="ArrowRight"){

            nextStory();

        }

        if(e.key==="ArrowLeft"){

            previousStory();

        }

    }

);


/*==================================================
SWIPE
==================================================*/

let touchStartX=0;

let touchEndX=0;

storybook.addEventListener(

    "touchstart",

    e=>{

        touchStartX=e.changedTouches[0].screenX;

    }

);

storybook.addEventListener(

    "touchend",

    e=>{

        touchEndX=e.changedTouches[0].screenX;

        const distance=

        touchEndX-touchStartX;

        if(Math.abs(distance)<50) return;

        if(distance<0){

            nextStory();

        }else{

            previousStory();

        }

    }

);


/*==================================================
INIT STORYBOOK
==================================================*/

buildStorybook();
/*==================================================
PART 3A
PUZZLE ENGINE V2
SETUP
==================================================*/

/*==================================================
DOM
==================================================*/

const startPuzzleBtn = document.getElementById("start-puzzle");
const puzzleBoard = document.getElementById("puzzle-board");
const pieceTray = document.getElementById("piece-tray");
const puzzleMessage = document.getElementById("puzzle-message");
const continueVideoBtn = document.getElementById("continue-video");

/*==================================================
CONFIG
==================================================*/

const PUZZLE_SIZE = 4;
const TILE_SIZE = 120;
const TOTAL_PIECES = PUZZLE_SIZE * PUZZLE_SIZE;

let draggedPiece = null;
let puzzleImage = null;
let puzzleStarted = false;

/*==================================================
START
==================================================*/

if(startPuzzleBtn){

    startPuzzleBtn.addEventListener("click",startPuzzle);

}

function startPuzzle(){

    showChapter("puzzle");

    if(puzzleStarted) return;

    puzzleStarted = true;

    loadPuzzleImage();

}

/*==================================================
LOAD IMAGE
==================================================*/

function loadPuzzleImage(){

    puzzleImage = new Image();

    puzzleImage.src = "assets/images/puzzle.jpg";

    puzzleImage.onload = ()=>{

        buildPuzzle();

    };

}

/*==================================================
BUILD
==================================================*/

function buildPuzzle(){

    puzzleBoard.innerHTML = "";

    pieceTray.innerHTML = "";

    puzzleMessage.classList.remove("show");

    buildBoard();

    buildPieces();

}

/*==================================================
BOARD
==================================================*/

function buildBoard(){

    for(let i=0;i<TOTAL_PIECES;i++){

        const slot = document.createElement("div");

        slot.className = "puzzle-slot";

        slot.dataset.index = i;

        puzzleBoard.appendChild(slot);

    }

}

/*==================================================
PIECES
==================================================*/

function buildPieces(){

    const order = [];

    for(let i=0;i<TOTAL_PIECES;i++){

        order.push(i);

    }

    shuffle(order);

    order.forEach(index=>{

        const canvas = document.createElement("canvas");

        canvas.width = TILE_SIZE;

        canvas.height = TILE_SIZE;

        canvas.className = "puzzle-piece";

        canvas.draggable = true;

        canvas.dataset.index = index;

        const ctx = canvas.getContext("2d");

        const sw = puzzleImage.width / PUZZLE_SIZE;

        const sh = puzzleImage.height / PUZZLE_SIZE;

        const sx = (index % PUZZLE_SIZE) * sw;

        const sy = Math.floor(index / PUZZLE_SIZE) * sh;

        ctx.drawImage(

            puzzleImage,

            sx,
            sy,
            sw,
            sh,

            0,
            0,
            TILE_SIZE,
            TILE_SIZE

        );

        pieceTray.appendChild(canvas);

    });

    attachPuzzleEvents();

}

/*==================================================
SHUFFLE
==================================================*/

function shuffle(array){

    for(

        let i=array.length-1;

        i>0;

        i--

    ){

        const j = Math.floor(

            Math.random()*(i+1)

        );

        [array[i],array[j]]=[array[j],array[i]];

    }

}
/*==================================================
PART 3B
DRAG & DROP
==================================================*/

/*==================================================
ATTACH EVENTS
==================================================*/

function attachPuzzleEvents(){

    const pieces = document.querySelectorAll(".puzzle-piece");

    const slots = document.querySelectorAll(".puzzle-slot");

    pieces.forEach(piece=>{

        piece.addEventListener("dragstart",dragStart);

        piece.addEventListener("dragend",dragEnd);

    });

    slots.forEach(slot=>{

        slot.addEventListener("dragover",dragOver);

        slot.addEventListener("drop",dropPiece);

    });

}

/*==================================================
DRAG START
==================================================*/

function dragStart(e){

    draggedPiece = this;

    this.classList.add("dragging");

    e.dataTransfer.effectAllowed = "move";

}

/*==================================================
DRAG END
==================================================*/

function dragEnd(){

    this.classList.remove("dragging");

}

/*==================================================
ALLOW DROP
==================================================*/

function dragOver(e){

    e.preventDefault();

}

/*==================================================
DROP
==================================================*/

function dropPiece(e){

    e.preventDefault();

    if(!draggedPiece) return;

    if(this.firstChild){

        wrongPiece();

        return;

    }

    const slotIndex = Number(this.dataset.index);

    const pieceIndex = Number(draggedPiece.dataset.index);

    if(slotIndex !== pieceIndex){

        wrongPiece();

        return;

    }

    this.appendChild(draggedPiece);

    draggedPiece.classList.remove("dragging");

    draggedPiece.classList.add("locked");

    draggedPiece.draggable = false;

    draggedPiece = null;

    checkPuzzle();

}

/*==================================================
WRONG PIECE
==================================================*/

function wrongPiece(){

    draggedPiece.classList.remove("wrong");

    void draggedPiece.offsetWidth;

    draggedPiece.classList.add("wrong");

}

/*==================================================
CHECK
==================================================*/

function checkPuzzle(){

    const slots = document.querySelectorAll(".puzzle-slot");

    const solved = [...slots].every(slot => slot.firstChild);

    console.log("Solved:", solved);

    if(!solved) return;

    console.log("COMPLETE PUZZLE CALLED");

    completePuzzle();

}
/*==================================================
PART 3C
COMPLETION
==================================================*/

/*==================================================
COMPLETE
==================================================*/

function completePuzzle(){

    if(state.puzzleSolved) return;

    state.puzzleSolved = true;

    saveProgress();

    unlockAchievement("puzzle");

    document.querySelectorAll(".puzzle-piece").forEach(piece=>{

        piece.classList.add("finished");

        piece.draggable = false;

    });

    puzzleBoard.classList.add("finished");

    pieceTray.classList.add("finished");

    createConfetti();

    setTimeout(()=>{

        puzzleMessage.classList.add("show");

    },1200);

}

/*==================================================
CONFETTI
==================================================*/

function createConfetti(){

    const container =
    document.getElementById("confetti-container");

    if(!container) return;

    container.innerHTML = "";

    for(let i=0;i<120;i++){

        const piece =
        document.createElement("div");

        piece.className="confetti";

        piece.style.left=Math.random()*100+"vw";

        piece.style.animationDelay=
        Math.random()+"s";

        piece.style.animationDuration=
        (2+Math.random()*2)+"s";

        container.appendChild(piece);

    }

}

/*==================================================
CONTINUE
==================================================*/

if(continueVideoBtn){

    continueVideoBtn.addEventListener(

        "click",

        ()=>{

            showChapter("video");

        }

    );

}

/*==================================================
RESTORE
==================================================*/

function restorePuzzle(){

    if(!state.puzzleSolved) return;

    buildPuzzle();

    const slots =
    document.querySelectorAll(".puzzle-slot");

    const pieces =
    document.querySelectorAll(".puzzle-piece");

    pieces.forEach(piece=>{

        const index =
        Number(piece.dataset.index);

        slots[index].appendChild(piece);

        piece.classList.add("locked");

        piece.classList.add("finished");

        piece.draggable=false;

    });

    puzzleBoard.classList.add("finished");

    pieceTray.classList.add("finished");

    puzzleMessage.classList.add("show");

}

restorePuzzle();
/*==================================================
PART 4A
VIDEO + REASONS
==================================================*/

/*==================================================
VIDEO DOM
==================================================*/

const birthdayVideo = document.getElementById("birthday-video");
const continueReasonsBtn = document.getElementById("continue-reasons");
const skipVideoBtn = document.getElementById("skip-video");

/*==================================================
REASONS DOM
==================================================*/

const reasonsGrid = document.getElementById("reasons-grid");
const continueLetterBtn = document.getElementById("continue-letter");
const reasonModal = document.getElementById("reason-modal");
const reasonTitle = document.getElementById("reason-title");
const reasonContent = document.getElementById("reason-content");
const closeReason = document.querySelector(".close-modal");

/*==================================================
VIDEO
==================================================*/

function unlockVideo(){

    continueReasonsBtn.disabled = false;
    continueReasonsBtn.classList.add("show");
    unlockAchievement("video");

}

if(birthdayVideo){

    birthdayVideo.addEventListener("ended", unlockVideo);

}

if(skipVideoBtn){

    skipVideoBtn.addEventListener("click", unlockVideo);

}

continueReasonsBtn.addEventListener("click", ()=>{

    showChapter("reasons");

});

/*==================================================
BUILD REASONS
==================================================*/

function buildReasons(){

    reasonsGrid.innerHTML = "";

    reasons.forEach((reason,index)=>{

        const envelope = document.createElement("div");

        envelope.className = "love-envelope";

        if(state.openedReasons.includes(index)){

            envelope.classList.add("opened");

        }

        envelope.style.transform = `rotate(${Math.random()*8-4}deg)`;

        envelope.innerHTML = `
            <div class="envelope-flap"></div>
            <div class="envelope-body">
                <span>💌</span>
            </div>
        `;

        envelope.addEventListener("click", ()=>{

            openReason(index);

        });

        reasonsGrid.appendChild(envelope);

    });

}

/*==================================================
OPEN REASON
==================================================*/

function openReason(index){

    const envelope = reasonsGrid.children[index];

    envelope.classList.add("opened");

    if(!state.openedReasons.includes(index)){

        state.openedReasons.push(index);

        saveProgress();

    }

    reasonTitle.textContent = `Little Letter #${index+1}`;

    reasonContent.innerHTML = `<p>${reasons[index]}</p>`;

    reasonModal.classList.remove("hidden");

    checkReasonsAchievement();

}

/*==================================================
CLOSE MODAL
==================================================*/

closeReason.addEventListener("click", ()=>{

    reasonModal.classList.add("hidden");

});

reasonModal.addEventListener("click",(e)=>{

    if(e.target===reasonModal){

        reasonModal.classList.add("hidden");

    }

});

/*==================================================
CONTINUE
==================================================*/

if(continueLetterBtn){

    continueLetterBtn.addEventListener("click", ()=>{

        showChapter("letter");

    });

}

/*==================================================
CHECK COMPLETE
==================================================*/

function checkReasonsAchievement(){

    if(state.openedReasons.length === reasons.length){

        unlockAchievement("reasons");

        if(continueLetterBtn){

            continueLetterBtn.classList.add("show");

        }

    }

}

/*==================================================
RESTORE
==================================================*/

buildReasons();

state.openedReasons.forEach(index=>{

    if(reasonsGrid.children[index]){

        reasonsGrid.children[index].classList.add("opened");

    }

});

if(
    continueLetterBtn &&
    state.openedReasons.length===reasons.length
){

    continueLetterBtn.classList.add("show");

}
/*==================================================
PART 4B
BIRTHDAY LETTER
==================================================*/

/*==================================================
DOM
==================================================*/

const openLetterBtn = document.getElementById("open-letter");
const letterStage = document.querySelector(".letter-stage");
const letterEnvelope = document.getElementById("letter-envelope");
const birthdayLetterElement = document.getElementById("birthday-letter");
const continueMemoryBtn = document.getElementById("continue-memory");


/*==================================================
BUILD LETTER
==================================================*/

function renderBirthdayLetter(){

    birthdayLetterElement.innerHTML = `

        <h2 class="letter-greeting">

            Dear Xiu Jin,

        </h2>

        <p>

            ${birthdayLetter.replace(/\n/g,"</p><p>")}

        </p>

        <div class="letter-signature">

            <p>With all my love,</p>

            <h3>Belle 🤍</h3>

        </div>

    `;

}


/*==================================================
OPEN LETTER
==================================================*/

function openBirthdayLetter(){

    if(state.letterOpened){

        return;

    }

    state.letterOpened = true;

    saveProgress();

    unlockAchievement("letter");

    letterStage.classList.add("opened");

    setTimeout(()=>{

        renderBirthdayLetter();

        birthdayLetterElement.classList.add("show");

    },600);

    setTimeout(()=>{

        continueMemoryBtn.classList.add("show");

    },1500);

}


/*==================================================
BUTTON
==================================================*/

if(openLetterBtn){

    openLetterBtn.addEventListener(

        "click",

        openBirthdayLetter

    );

}


/*==================================================
CONTINUE
==================================================*/

if(continueMemoryBtn){

    continueMemoryBtn.addEventListener(

        "click",

        ()=>{

            showChapter("memory");

        }

    );

}


/*==================================================
RESTORE
==================================================*/

/*==================================================
RESTORE
==================================================*/

/* Keep the Birthday Letter closed every time
   until the user clicks "Open My Letter". */

state.letterOpened = false;

birthdayLetterElement.innerHTML = "";

birthdayLetterElement.classList.remove("show");

continueMemoryBtn.classList.remove("show");

letterEnvelope.classList.remove("opened");

document
    .querySelector(".letter-stage")
    .classList.remove("opened");
/*==================================================
PART 5A
MEMORY JAR
==================================================*/

/*==================================================
DOM
==================================================*/

const memoryJar =
document.getElementById("memory-jar");

const memoryPaper =
document.getElementById("memory-paper");

const memoryText =
document.getElementById("memory-text");

const continueGalleryBtn =
document.getElementById("continue-gallery");


/*==================================================
DRAW MEMORY
==================================================*/

function drawMemory(){

    if(

        state.viewedJarMessages.length===

        jarMessages.length

    ){

        unlockAchievement("memory");

    }

    let available = [];

    jarMessages.forEach((message,index)=>{

        if(

            !state.viewedJarMessages.includes(index)

        ){

            available.push(index);

        }

    });

    if(available.length===0){

        available =

        [...Array(jarMessages.length).keys()];

    }

    const random =

    available[

        Math.floor(

            Math.random()*available.length

        )

    ];

    if(

        !state.viewedJarMessages.includes(random)

    ){

        state.viewedJarMessages.push(random);

    }

    saveProgress();

    memoryJar.classList.add("shake");

    setTimeout(()=>{

        memoryJar.classList.remove("shake");

    },600);

    memoryText.textContent =

    jarMessages[random];

    memoryPaper.classList.add("show");

    continueGalleryBtn.classList.add("show");

}


/*==================================================
BUTTON
==================================================*/

memoryJar.addEventListener(

    "click",

    drawMemory

);


/*==================================================
CONTINUE
==================================================*/

continueGalleryBtn.addEventListener(

    "click",

    ()=>{

        showChapter("gallery");

    }

);


/*==================================================
RESTORE
==================================================*/

if(

    state.viewedJarMessages.length

){

    const last =

    state.viewedJarMessages[

        state.viewedJarMessages.length-1

    ];

    memoryText.textContent =

    jarMessages[last];

    memoryPaper.classList.add("show");

    continueGalleryBtn.classList.add("show");

}
/*==================================================
PART 5B
PHOTO GALLERY
==================================================*/

/*==================================================
DOM
==================================================*/

const galleryGrid =
document.getElementById("gallery-grid");

const lightbox =
document.getElementById("lightbox");

const lightboxImage =
document.getElementById("lightbox-image");

const lightboxCaption =
document.getElementById("lightbox-caption");

const lightboxClose =
document.getElementById("lightbox-close");

const lightboxNext =
document.getElementById("lightbox-next");

const lightboxPrev =
document.getElementById("lightbox-prev");

const continueEndingBtn =
document.getElementById("continue-ending");

let currentGalleryIndex = 0;


/*==================================================
BUILD
==================================================*/

function buildGallery(){

    galleryGrid.innerHTML="";

    gallery.forEach((photo,index)=>{

        const card=document.createElement("div");

        card.className="gallery-card";

        card.style.transform=
        `rotate(${Math.random()*6-3}deg)`;

        card.innerHTML=`

            <img
                src="${photo.image}"
                alt="${photo.title}">

            <p>${photo.title}</p>

        `;

        card.addEventListener(

            "click",

            ()=>{

                openGallery(index);

            }

        );

        galleryGrid.appendChild(card);

    });

}


/*==================================================
OPEN
==================================================*/

function openGallery(index){

    currentGalleryIndex=index;

    updateGallery();

    lightbox.classList.remove("hidden");

    document.body.style.overflow="hidden";

}


/*==================================================
UPDATE
==================================================*/

function updateGallery(){

    const photo=

    gallery[currentGalleryIndex];

    lightboxImage.src=

    photo.image;

    lightboxCaption.textContent=

    photo.title;

    if(

        !state.viewedGallery.includes(

            currentGalleryIndex

        )

    ){

        state.viewedGallery.push(

            currentGalleryIndex

        );

        saveProgress();

    }

    if(

        state.viewedGallery.length===

        gallery.length

    ){

        unlockAchievement("gallery");

        continueEndingBtn.classList.add("show");

    }

}


/*==================================================
NEXT
==================================================*/

function nextGallery(){

    currentGalleryIndex++;

    if(

        currentGalleryIndex>=gallery.length

    ){

        currentGalleryIndex=0;

    }

    updateGallery();

}


/*==================================================
PREVIOUS
==================================================*/

function previousGallery(){

    currentGalleryIndex--;

    if(

        currentGalleryIndex<0

    ){

        currentGalleryIndex=

        gallery.length-1;

    }

    updateGallery();

}


/*==================================================
CLOSE
==================================================*/

function closeGallery(){

    lightbox.classList.add("hidden");

    document.body.style.overflow="";

}


/*==================================================
BUTTONS
==================================================*/

lightboxNext.addEventListener(

    "click",

    nextGallery

);

lightboxPrev.addEventListener(

    "click",

    previousGallery

);

lightboxClose.addEventListener(

    "click",

    closeGallery

);

continueEndingBtn.addEventListener(

    "click",

    ()=>{

        showChapter("ending");

        startCelebration();

    }

);


/*==================================================
INIT
==================================================*/

buildGallery();/*==================================================
PART 6
ACHIEVEMENTS
SECRET ENDING
==================================================*/

/*==================================================
DOM
==================================================*/

const achievementPopup =
document.getElementById("achievement-popup");

const achievementTitle =
document.getElementById("achievement-title");

const achievementDescription =
document.getElementById("achievement-description");

const secretButton =
document.getElementById("secret-button");

const secretModal =
document.getElementById("secret-modal");

const secretMessage =
document.getElementById("secret-message");

const restartButton =
document.getElementById("restart-button");

const restartModal =
document.getElementById("restart-modal");

const confirmRestart =
document.getElementById("confirm-restart");

const cancelRestart =
document.getElementById("cancel-restart");


/*==================================================
UNLOCK ACHIEVEMENT
==================================================*/

function unlockAchievement(id){

    if(state.achievements.includes(id)){

        return;

    }

    const achievement =
    achievements.find(a=>a.id===id);

    if(!achievement){

        return;

    }

    state.achievements.push(id);

    saveProgress();

    showAchievement(achievement);

}


/*==================================================
POPUP
==================================================*/

function showAchievement(data){

    if(!achievementPopup) return;

    achievementTitle.textContent =
    data.title;

    achievementDescription.textContent =
    data.description;

    achievementPopup.classList.remove("show");

    void achievementPopup.offsetWidth;

    achievementPopup.classList.add("show");

}


/*==================================================
SECRET ENDING
==================================================*/

function openSecret(){

    const random =

    Math.floor(

        Math.random() *

        secretMessages.length

    );

    secretMessage.textContent =

    secretMessages[random];

    secretModal.classList.remove("hidden");

    unlockAchievement("secret");

}

if(secretButton){

    secretButton.addEventListener(

        "click",

        openSecret

    );

}


/*==================================================
CLOSE SECRET
==================================================*/

secretModal.addEventListener(

    "click",

    e=>{

        if(e.target===secretModal){

            secretModal.classList.add("hidden");

        }

    }

);
/*==================================================
FINAL CELEBRATION
==================================================*/

const confettiContainer =
document.getElementById("confetti-container");

const heartsContainer =
document.getElementById("hearts-container");

function startCelebration(){

    if(!confettiContainer || !heartsContainer){

        return;

    }

    for(let i=0;i<80;i++){

        setTimeout(createConfetti,i*40);

    }

    setInterval(createHeart,500);

}

function createConfetti(){

    const piece=document.createElement("div");

    piece.className="confetti";

    piece.style.left=Math.random()*100+"%";

    piece.style.backgroundColor=[

        "#E8C27B",

        "#D8A7B1",

        "#FFFFFF",

        "#F4E7D3"

    ][Math.floor(Math.random()*4)];

    piece.style.animationDuration=

        (4+Math.random()*3)+"s";

    confettiContainer.appendChild(piece);

    setTimeout(()=>{

        piece.remove();

    },7000);

}

function createHeart(){

    const heart=document.createElement("div");

    heart.className="heart";

    heart.textContent="🤍";

    heart.style.left=Math.random()*100+"%";

    heart.style.animationDuration=

        (4+Math.random()*2)+"s";

    heartsContainer.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },6000);

}
/*==================================================
RESTART
==================================================*/

if(restartButton){

    restartButton.addEventListener(

        "click",

        ()=>{

            restartModal.classList.remove("hidden");

        }

    );

}

cancelRestart.addEventListener(

    "click",

    ()=>{

        restartModal.classList.add("hidden");

    }

);

confirmRestart.addEventListener("click",()=>{

    localStorage.removeItem(STORAGE_KEY);

    state.currentChapter = "cover";
    state.currentStory = 0;
    state.puzzleSolved = false;
    state.letterOpened = false;
    state.openedReasons = [];
    state.viewedJarMessages = [];
    state.viewedGallery = [];
    state.achievements = [];

    location.reload();

});


/*==================================================
RESTORE STATE
==================================================*/

function restoreProgress(){

    if(state.letterOpened){

        birthdayLetterElement.innerHTML =

        birthdayLetter.replace(/\n/g,"<br>");

        birthdayLetterElement.classList.add("show");

    }

    buildReasons();

    buildGallery();

}

/*==================================================
FINAL INIT
==================================================*/

restoreProgress();
