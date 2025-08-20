import { catsData } from "./data.js"

const emotionRadio = document.getElementById('emotion-radios')
const gifOnlyInput = document.getElementById('gifs-only-option')
const getImgBtn = document.getElementById('get-image-btn')
const modalCloseBtn = document.getElementById('meme-modal-close-btn')
const memeModal = document.getElementById("meme-modal")
const memeModalInner = document.getElementById("meme-modal-inner")

document.addEventListener('click', function (e) {
    if (e.target.id === "meme-modal-close-btn" || e.target.localName === "main"){
        memeModal.style.display = "none"
    }
})

function getEmotions(catsData) {
    const emotionsArr = []
    catsData.forEach(function (cat) {
        cat.emotionTags.forEach(function (emotion) {
            if (!emotionsArr.includes(emotion)) {
                emotionsArr.push(emotion)
            }

        })
    })

    return emotionsArr
}

const emotions = getEmotions(catsData)
function renderEmotions(catsData) {
    let renderHtml = ''
    for (let emo of emotions) {
        renderHtml += `
        <div class="radio hover">
            <label for=${emo}>${emo}</label>
            <input 
            class="emotion-radios" 
            type="radio" 
            id=${emo}
            value=${emo}
            name="emotions">
        </div>`
    }

    emotionRadio.innerHTML = renderHtml
}

let emotionId = ''
renderEmotions(catsData)

emotionRadio.addEventListener('change', function (e) {
    const radioCls = document.querySelectorAll(".radio")
    for (let radio of radioCls) {
        radio.classList.remove("highlight")
    }
    e.target.parentElement.classList.add("highlight")
    emotionId = e.target.id
})

function getMatchingCatsArr() {
   }


function renderMeme() {

    let matchingCatsArr = []

    if (document.querySelector('input[type="radio"]:checked')) {
        const selectedEmo = document.querySelector('input[type="radio"]:checked').value
        const isGif = gifOnlyInput.checked

        matchingCatsArr = catsData.filter(function (cat) {
            if (isGif) {
                return cat.emotionTags.includes(selectedEmo) && cat.isGif
            } else {
                return cat.emotionTags.includes(selectedEmo)
            }
        })
    }


    let catHtml = ''
    matchingCatsArr.forEach(function(cat){
        catHtml += `
        <img 
        src="images/${cat.image}" 
        alt="${cat.alt}" 
        class="cat-img"
        >`
    })

    memeModalInner.innerHTML = catHtml
    memeModal.style.display = "flex"
}

getImgBtn.addEventListener('click', renderMeme)
