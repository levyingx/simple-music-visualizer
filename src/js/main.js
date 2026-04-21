const app = document.getElementById('app')

const visualizer = document.getElementById('visualizer')

const previousBtn = document.getElementById("previous-btn")
const playBtn = document.getElementById("play-btn")
const nextBtn = document.getElementById("next-btn")

const audioElement = document.createElement('audio')
const srcArray = ['public/audio/star_imanu_remix.mp3', 'public/audio/tune.wav']
audioElement.src = srcArray[1]
audioElement.style.display = 'none'
app.appendChild(audioElement)

function toggleAudioElement() {
    if (audioContext.state === 'suspended') {
        audioContext.resume()
    }

    isPlayBtnClicked = !isPlayBtnClicked
    if (isPlayBtnClicked) {
        playBtn.innerHTML = '<i class="ph ph-pause"></i>'
        audioElement.play()
    } else {
        playBtn.innerHTML = '<i class="ph ph-play"></i>'
        audioElement.pause()
    }
}

function listen(interval = 0.01) {
    setInterval(() => {
        analyser.getByteFrequencyData(dataArray)
        animate()
    }, interval);
}

function animate() {
    dataArray.forEach((e, i) => {
        const bar = document.getElementById(`bar-${i}`)
        bar.style.backgroundColor = `rgb(${e + 50}, ${e / 4}, 0)`
    });
}

let isPlayBtnClicked = false

window.addEventListener('keydown', e => {
    const space = ' '
    if (e.key === space) {
        toggleAudioElement()
        listen()
    }
})

playBtn.addEventListener('click', e => {
    toggleAudioElement()
    listen()
})

const audioContext = new AudioContext()
const analyser = audioContext.createAnalyser()
analyser.fftSize = 1024
const bufferLength = analyser.frequencyBinCount;
const dataArray = new Uint8Array(bufferLength);

const track = audioContext.createMediaElementSource(audioElement)
track.connect(analyser)
analyser.connect(audioContext.destination)

for (let i = 0, j = 0; i < window.innerWidth; i += (window.innerWidth / bufferLength), j++) {
    const bar = document.createElement('div')
    bar.id = `bar-${j}`
    bar.style.backgroundColor = 'rgb(176, 53, 0)'
    bar.style.position = 'absolute'
    bar.style.top = '0'
    bar.style.left = i + 'px'
    bar.style.width = '0.5rem'
    bar.style.height = `${window.innerHeight - 2}px`
    bar.style.transform = 'scale(1, -1)'
    bar.style.opacity = (i / window.innerWidth) * 0.8 + 0.2
    visualizer.appendChild(bar)
}