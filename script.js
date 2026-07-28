// Phase 1: Array of Texts
let easytext = [
    'The sun rose over the quiet town. Birds sang in the trees as people woke up and started their day. It was going to be a warm and sunny morning.',
    'She walked to the store to buy some bread and milk. The shop was busy but she found what she needed quickly. On her way home, she saw a friend and waved.',
    'The dog ran across the park chasing a ball. He was fast and loved to play. After a while, he got tired and lay down in the cool shade of a big oak tree.',
    'I like to read books before I go to sleep. It helps me relax after a long day. My favorite stories are about adventure and travel to far away places.',
    'The kitchen smelled of fresh coffee and toast. Mom was making breakfast while dad read the news. It was a normal morning in their small but cozy home.',
    'We went to the beach last summer. The water was blue and the sand was warm. We built a big sand castle and looked for shells along the shore.',
    'My best friend lives next door to me. We play games together after school. Sometimes we ride our bikes around the block or sit and talk for hours.',
    'The cat sat on the window sill watching the rain. Drops fell down the glass one by one. She seemed happy to be inside where it was dry and warm.',
    'Spring is my favorite time of year. Flowers start to bloom and the days get longer. I love to see the trees turn green again after the cold winter months.',
    'The music played softly in the room. She closed her eyes and let the sounds wash over her. It was a simple song but it made her feel at peace.',
]
let mediumtext = [
    "Learning a new skill takes patience and consistent practice. Whether you're studying a language, picking up an instrument, or mastering a sport, the key is to show up every day. Small improvements compound over time, and before you know it, you'll have made remarkable progress.",
    "The old lighthouse had stood on the cliff for over a century, guiding sailors safely through treacherous waters. Its beam cut through the fog each night, a reassuring presence for those navigating the rocky coastline. Many storms had tested its structure, but it remained steadfast.",
    "Coffee culture has evolved dramatically in recent decades. What was once a simple morning ritual has become an art form, with baristas crafting intricate latte designs and roasters sourcing beans from remote mountain villages. The humble cup of coffee now tells a global story.",
    "Urban gardens are transforming city landscapes around the world. Residents are converting rooftops, balconies, and abandoned lots into thriving green spaces. These initiatives not only provide fresh produce but also create communities, reduce stress, and help combat the urban heat island effect.",
    "The documentary explored how technology shapes our daily habits. From the moment we wake to an alarm on our phones to the podcasts we fall asleep to, digital tools have woven themselves into the fabric of modern life. The question is: are we in control?",
    "Traveling by train offers a unique perspective on the countryside. Unlike flying, which reduces landscapes to abstract patterns, rail journeys let you witness the gradual transitions between regions. You see farms give way to forests, and small towns emerge from rolling hills.",
    "The chef believed that great cooking starts with quality ingredients. She visited local farmers each week, selecting vegetables at their peak ripeness. Her menu changed with the seasons, reflecting what the land offered. Diners appreciated the freshness they could taste in every bite.",
    "Libraries have reinvented themselves for the digital age. Beyond lending books, they now offer coworking spaces, 3D printers, recording studios, and coding workshops. These community hubs have become places where people of all ages come to learn, create, and connect with others.",
    "The architect designed buildings that worked with nature rather than against it. Large windows captured natural light, reducing the need for electricity. Green roofs absorbed rainwater and provided insulation. Her philosophy was simple: sustainable design should be beautiful, functional, and accessible to everyone.",
    "Night markets come alive after sunset in cities across Asia. Vendors set up stalls selling everything from grilled skewers to handmade crafts. The air fills with enticing aromas and the buzz of conversation. Locals and tourists alike wander through, sampling street food and hunting for bargains."
]
let hardtext = [
    "The philosopher's argument hinged on a seemingly paradoxical assertion: that absolute freedom, pursued without constraint, inevitably undermines itself. Consider, she wrote, how the libertarian ideal—when taken to its logical extreme—produces conditions in which the powerful dominate the weak, thereby eliminating freedom for the majority. Her critics dismissed this as sophistry; her supporters hailed it as profound.",
    "Quantum entanglement Einstein's spooky action at a distance continues to perplex physicists and philosophers alike. When two particles become entangled, measuring one instantaneously affects the other, regardless of the distance separating them. This phenomenon doesn't violate relativity (no information travels faster than light), yet it challenges our intuitions about locality, causality, and the nature of reality itself.",
    "The Renaissance polymath's correspondence reveals a mind of extraordinary breadth: in a single week's letters, he discussed astronomical observations, critiqued a colleague's architectural drawings, proposed improvements to the city's sewage system, and composed a sonnet for a patron's daughter. Specialization, he remarked wryly, is for insects. His contemporaries found him exhausting; posterity finds him inspirational.",
    "Algorithmic trading has fundamentally restructured financial markets. High-frequency systems execute thousands of transactions per second, exploiting minute price discrepancies across exchanges. Critics argue this creates systemic fragility the 2010 Flash Crash saw the Dow Jones plummet 1,000 points in minutes before recovering. Proponents counter that algorithms provide liquidity and reduce spreads, ultimately benefiting retail investors.",
    "The biographer faced an ethical dilemma: her subject's private journals recently discovered in an attic contained revelations that would overturn his carefully cultivated public image. Should she publish them? Biography, she mused, exists in tension between truth-telling and respect for the dead. After months of deliberation, she chose disclosure, reasoning that sanitized history serves no one.",
    "Microplastics have infiltrated virtually every ecosystem on Earth, from the Mariana Trench to Arctic ice cores. These polymer fragments smaller than 5mm in diameter originate from degrading consumer products, synthetic textiles, and industrial processes. Researchers have detected them in human blood, placental tissue, and breast milk; their long-term health implications remain disturbingly unclear. The ubiquity of plastic pollution represents an unprecedented experiment on planetary biology.",
    "The conductor's interpretation of Mahler's Ninth Symphony emphasized its prophetic qualities the premonition of catastrophe, the aching nostalgia for a world about to vanish. Mahler composed this knowing he was dying, she explained in the program notes, but he also intuited, somehow, that European civilization itself stood at the precipice. The orchestra's performance—hushed, trembling, transcendent—left the audience in stunned silence.",
    "Constitutional scholars continue debating the counter-majoritarian difficulty: how can judicial review whereby unelected judges overturn legislation passed by democratic representatives—be reconciled with popular sovereignty? Some argue courts protect minority rights against tyrannical majorities; others contend this reasoning masks ideological preferences in neutral-sounding jurisprudence. The tension, perhaps, is irresolvable; democratic systems must balance competing values rather than optimize for any single principle.",
    "The novelist's prose style elliptical, fragmented, punctuated by abrupt temporal shifts reflected her thematic preoccupations: memory's unreliability, identity's fluidity, the impossibility of objective narration. Every story, she declared in an interview, is simultaneously true and false; it reveals by concealing, illuminates by casting shadows. Critics accused her of obscurantism; she responded that clarity itself can be a form of deception.",
    "The archaeological expedition unearthed artifacts that complicated prevailing theories about Bronze Age trade networks. Obsidian from Anatolia, lapis lazuli from Afghanistan, and amber from the Baltic all discovered in a single Mycenaean tomb—suggested commercial connections far more extensive than previously hypothesized. We've underestimated ancient peoples' navigational capabilities and their appetite for luxury goods, the lead researcher observed. Globalization isn't as modern as we assume.",
]
// Phase 1: End...

// Phase 2: Get Element From HTML
const easyButton = document.querySelector('#easy')
const mediumButton = document.querySelector('#medium')
const hardButton = document.querySelector('#hard')
const paragraph = document.querySelector('#text')
const timer = document.querySelector('#time')
const Layer = document.querySelector('#Layer')
const startbtn = document.querySelector('#modal > button')
const restartbtn = document.querySelector('#restart')
const hiddenInput = document.querySelector('#hiddenInput')
const body = document.querySelector('body')
const img = document.querySelector('section>img')
const title = document.querySelector('section>h3')
const paragraphTitle = document.querySelector('section>p')
const TimeTitle = document.querySelector('#TimeTitle')
const Difficulty = document.querySelector('div>h4')
const correctSound = document.querySelector('#correctSound')
const errorSound = document.querySelector('#errorSound')
const gameoverSound = document.querySelector('#gameoverSound')
const footer = document.querySelector('#footer')
Layer.style.display = 'block'
// Phase 2: End

// Phase 3: Situation Of Game
const game = {
    currentIndex: 0,
    counter: 60,
    myInterval: null,
}
// Phase 3: End

// Phase 4: ToggleMode
const setDarkMode = () => {
    body.style.backgroundColor = '#0F172A'
    body.style.transition = '0.5s background-color'
    body.style.color = '#CBD5E1'
    title.style.color = '#CBD5E1'
    paragraphTitle.style.color = '#CBD5E1'
    timer.style.color = '#F59E0B'
    TimeTitle.style.color = '#CBD5E1'
    paragraph.style.color = '#CBD5E1'
    footer.style.color = '#CBD5E1'
}

const setLightMode = () => {
    body.style.backgroundColor = '#CBD5E1'
    body.style.transition = '0.5s background-color'
    body.style.color = '#0F172A'
    title.style.color = '#0F172A'
    paragraphTitle.style.color = '#0F172A'
    TimeTitle.style.color = '#0F172A'
    timer.style.color = '#F59E0B'
    paragraph.style.color = '#0F172A'
    footer.style.color = '#0F172A'
}

let images = [
    'assets/images/sun.svg',
    'assets/images/moon.svg',
]

let currentImage = 0

img.addEventListener('click', () => {
    if (currentImage < images.length - 1) {
        currentImage++
        setLightMode()
    }
    else {
        currentImage = 0
        setDarkMode()
    }
    img.setAttribute('src', images[currentImage])
})
// Phase 4: End


// Phase 5: Start Typing
const startTyping = () => {
    startbtn.addEventListener('click', () => {
        Layer.style.display = 'none'
        hiddenInput.focus()
        paragraph.innerHTML = 'Please Click On Buttons (Easy - Medium - Hard)'
    })
}
startTyping()

// Phase 5: End

// Phase 6: PlayAgain
const playAgain = () => {
    Layer.style.display = 'none'
    hiddenInput.focus()
    timer.innerHTML = '0:60'
    paragraph.innerHTML = 'Please Click On Buttons (Easy - Medium - Hard)'
    hiddenInput.value = null
    game.currentIndex = 0
    game.counter = 60
}
// Phase 6: End

// Phase 7: Timer
const timerInterval = () => {
    clearInterval(game.myInterval)
    game.myInterval = setInterval(() => {
        game.counter--
        if (game.counter <= 0) {
            clearInterval(game.myInterval)
            gameoverSound.play()
            paragraph.innerHTML = ''
            hiddenInput.value = ''
            Layer.style.display = 'flex'
            Layer.innerHTML = `
            <div id="resultBox">
            <h1>Time Over ⏰</h1>
            <button id="playAgain">Play Again</button>
            </div>
            `
            const playAgainbtn = document.querySelector('#resultBox>button')
            playAgainbtn.addEventListener('click', () => {
                playAgain()
            })
        }
        timer.style.color = '#F59E0B'
        if (game.counter >= 10) {
            timer.innerHTML = `0:${game.counter}`
        } else {
            timer.innerHTML = `0:0${game.counter}`
        }

    }, 1000)
}
// Phase 7: End


// Phase 8: Restart
const restart = () => {
    restartbtn.addEventListener('click', () => {
        clearInterval(game.myInterval)
        game.counter = 60
        timer.innerHTML = '0:60'
        game.currentIndex = 0
        hiddenInput.value = ''
        const spans = document.querySelectorAll('#text span')
        spans.forEach((span) => {
            span.style.color = '#64748B'
            timerInterval()
        })
    })
}
// Phase 8: End

// Phase 9: Show Text in Page
const startGame = (texts) => {
    let random = Math.floor(Math.random() * texts.length)
    insertedText(texts[random])
    hiddenInput.focus()
    game.counter = 60
    timer.innerHTML = '0:60'
    timerInterval()
    restart()
}

easyButton.addEventListener('click', () => {
    startGame(easytext)
})

mediumButton.addEventListener('click', () => {
    startGame(mediumtext)
})

hardButton.addEventListener('click', () => {
    startGame(hardtext)
})
// Phase 9: End


// Phase 10: Text to Letter
const insertedText = (text) => {
    game.currentIndex = 0
    hiddenInput.value = ''
    paragraph.innerHTML = ''
    text.split('').forEach((letter) => {
        const span = document.createElement('span')
        span.innerHTML = letter
        paragraph.appendChild(span)
    })
}
// Phase 10: End

// Phase 11: Check Typed Text
hiddenInput.addEventListener('keydown', (event) => {
    const spans = document.querySelectorAll('#text span')
    const currentLetter = spans[game.currentIndex]
    const pressedLetter = event.key

    if (pressedLetter.length > 1) {
        return false
    }

    if (pressedLetter == currentLetter.innerHTML) {
        currentLetter.style.color = '#22C55E'
        game.currentIndex++
        correctSound.currentTime = 0
        correctSound.play()
    }

    else {
        currentLetter.style.color = '#EF4444'
        errorSound.currentTime = 0
        errorSound.play()
    }

    if (game.currentIndex == spans.length) {
        clearInterval(game.myInterval)
        Layer.style.display = 'flex'
        Layer.innerHTML = `
        <div id="resultBox">
        <h1>You Win 🎉</h1>
        <button id="playAgain">Play Again</button>
        </div>
        `
        const playAgainbtn = document.querySelector('#resultBox>button')
        playAgainbtn.addEventListener('click', () => {
            playAgain()
        })
    }
})
// Phase 11: End


// Phase 12: Page Click
document.querySelector('body').addEventListener('click', () => {
    hiddenInput.focus()
})
// Phase 12: End

