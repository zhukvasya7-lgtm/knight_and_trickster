let state = {
    step: 0,
    mode: 'idealist',
    ideal: 50,
    cynic: 50,
    coins: 20
};

const story = [
    {
        chapter: "Глава I • Дорога в Ла-Манчу",
        idealist: {
            title: "Армия коварных великанов",
            text: "На горизонте виднеются тридцать чудовищных великанов, размахивающих руками длиной в две мили! Твой оруженосец дрожит от страха и лепечет что-то про муку и зерно, но рыцарский долг велит сокрушить это зло ради Прекрасной Дамы.",
            quote: "«Не бегите, трусливые и подлые создания! На вас нападает всего один рыцарь!» — Сервантес, «Дон Кихот»"
        },
        picaro: {
            title: "Старые ветряные мельницы",
            text: "Пыльная дорога, жара, в животе урчит. Перед вами стоят обычные ветряные мельницы. Твой полоумный хозяин на ржавой кляче уже опустил копьё и собирается разбить себе лоб о деревянные лопасти.",
            quote: "«Бог с вами, сеньор! Ведь это не великаны, а ветряные мельницы...» — Санчо Панса"
        },
        choices: [
            {
                text: "Атаковать великанов с копьём наперевес! (Путь Идеалиста)",
                effect: { ideal: 20, cynic: -10, coins: -5 },
                feedback: "Лопасть подхватила копьё и швырнула вас в пыль. Доспехи помяты, зато честь спасена!"
            },
            {
                text: "Сказать, что злой волшебник превратил великанов в мельницы, и пойти в трактир (Путь Плута)",
                effect: { ideal: -10, cynic: 20, coins: -3 },
                feedback: "Вы благоразумно объехали мельницы и пообедали луком с сыром. Желудок доволен."
            }
        ]
    },
    {
        chapter: "Глава II • Постоялый двор",
        idealist: {
            title: "Замок благородного сеньора",
            text: "К вечеру вы добрались до неприступного замка с башнями. Сам кастелян вышел встретить вас, а прекрасные принцессы накрывают пир. По законам странствующего рыцарства, герои не платят за постой!",
            quote: "«Разве вы читали в рыцарских романах, чтобы рыцарь платил за ночлег?»"
        },
        picaro: {
            title: "Клоповник у дороги",
            text: "Грязный трактир, где вино разбавляют водой, а в похлёбке плавает старый башмак. Хозяин — хитрый пройдоха, который сдерёт три шкуры, если не обмануть его первым.",
            quote: "«Голод — лучший учитель плутовства» — «Ласарильо с Тормеса»"
        },
        choices: [
            {
                text: "Произнести речь о благородстве и отказаться платить по законам рыцарства",
                effect: { ideal: 20, cynic: -15, coins: 0 },
                feedback: "Хозяин поколотил оруженосца и отобрал седельную сумку, но вы уехали с гордо поднятой головой."
            },
            {
                text: "Сыграть на жадности трактирщика и обменять пустой пузырёк на ужин, выдав его за «бальзам»",
                effect: { ideal: -15, cynic: 20, coins: 8 },
                feedback: "Плутовская уловка сработала! Вы сыты, а в кошельке прибавилось монет."
            }
        ]
    },
    {
        chapter: "Глава III • Дороги Тридцатилетней войны",
        idealist: {
            title: "Битва за справедливость",
            text: "На лесной опушке отряд латников ведёт в кандалах несчастных пленников. Справедливость требует освободить угнетённых, ведь каждый человек рождён свободным!",
            quote: "«Свобода, Санчо, есть одна из самых драгоценных щедрот, которые небо изливает на людей»."
        },
        picaro: {
            title: "Мародёры и каторжники",
            text: "Пьяные солдаты конвоируют шайку головорезов и воров на галеры. В это смутное время барокко каждый сам за себя — стоит ли лезть под пули ради тех, кто завтра сам тебя ограбит?",
            quote: "«В мире, где правят меч и золото, выживает лишь тот, кто носит маску» — Гриммельсгаузен, «Симплициссимус»"
        },
        choices: [
            {
                text: "Освободить узников и потребовать, чтобы они поклонились вашей Даме",
                effect: { ideal: 25, cynic: -15, coins: -7 },
                feedback: "Освобождённые каторжники закидали вас камнями и украли плащ. Идеалы требуют жертв."
            },
            {
                text: "Притвориться слепым нищим, пропустить отряд и обобрать обоз сзади",
                effect: { ideal: -15, cynic: 25, coins: 12 },
                feedback: "Никто не заметил подвоха. Вы разжились золотом, но в душе стало пусто и холодно."
            }
        ]
    }
];
function togglePerspective() {
    state.mode = (state.mode === 'idealist') ? 'picaro' : 'idealist';
    document.body.className = 'mode-' + state.mode;
    const label = document.getElementById('lens-name');
    label.innerText = (state.mode === 'idealist')
        ? 'Очки Идеалиста (Возрождение)'
        : 'Взгляд Плута (Барокко)';
    renderScene();
}

function renderScene() {
    if (state.step >= story.length) {
        renderEnding();
        return;
    }

    const current = story[state.step];
    const view = current[state.mode];

    document.getElementById('chapter-tag').innerText = current.chapter;
    document.getElementById('scene-title').innerText = view.title;
    document.getElementById('scene-text').innerText = view.text;
    document.getElementById('scene-quote').innerText = view.quote;

    const choicesBox = document.getElementById('choices-box');
    choicesBox.innerHTML = '';

    current.choices.forEach(function(choice) {
        const btn = document.createElement('button');
        btn.className = 'choice-btn';
        btn.innerText = choice.text;
        btn.onclick = function() {
            makeChoice(choice);
        };
        choicesBox.appendChild(btn);
    });
}

function makeChoice(choice) {
    state.ideal = Math.max(0, Math.min(100, state.ideal + choice.effect.ideal));
    state.cynic = Math.max(0, Math.min(100, state.cynic + choice.effect.cynic));
    state.coins += choice.effect.coins;

    updateBars();

    const choicesBox = document.getElementById('choices-box');
    choicesBox.innerHTML = '';

    const fb = document.createElement('blockquote');
    fb.innerText = choice.feedback;

    const nextBtn = document.createElement('button');
    nextBtn.className = 'choice-btn';
    nextBtn.style.marginTop = '12px';
    nextBtn.style.fontWeight = 'bold';
    nextBtn.innerText = 'Продолжить путь →';
    nextBtn.onclick = function() {
        state.step++;
        renderScene();
    };

    choicesBox.appendChild(fb);
    choicesBox.appendChild(nextBtn);
}

function updateBars() {
    document.getElementById('bar-ideal').style.width = state.ideal + '%';
    document.getElementById('val-ideal').innerText = state.ideal;
    document.getElementById('bar-cynic').style.width = state.cynic + '%';
    document.getElementById('val-cynic').innerText = state.cynic;
    document.getElementById('val-coins').innerText = state.coins;
}

function renderEnding() {
    document.getElementById('toggle-lens').style.display = 'none';
    document.getElementById('chapter-tag').innerText = 'Эпилог';

    let title = '', desc = '', quote = '';

    if (state.ideal >= 75) {
        title = 'Рыцарь Печального Образа (Триумф Возрождения)';
        desc = 'Вы остались верны высоким идеалам гуманизма вопреки жестокому веку. Мир так и не исправился, но ваша вера в человека стала легендой.';
        quote = '«Быть может, я безумен, но мир без мечты ещё безумнее».';
    } else if (state.cynic >= 75) {
        title = 'Король Плутов (Финал в духе Пикарески)';
        desc = 'Вы перехитрили всех — трактирщиков, солдат и судей. Кошель полон золота, но вы больше не верите ни в честь, ни в любовь.';
        quote = '«Вся жизнь — игра, где выигрывает тот, кто прячет козырь в рукаве».';
    } else {
        title = 'Мудрость Санчо Пансы (Гармония эпох)';
        desc = 'Вы научились видеть и звёзды над головой, и камни под ногами. Вы сохранили жизнь, рассудок и частицу мечты.';
        quote = '«Не всё то золото, что блестит, но и без мечты человек — лишь тень».';
    }

    document.getElementById('scene-title').innerText = title;
    document.getElementById('scene-text').innerText = desc;
    document.getElementById('scene-quote').innerText = quote;

    const choicesBox = document.getElementById('choices-box');
    choicesBox.innerHTML = '';

    const restartBtn = document.createElement('button');
    restartBtn.className = 'choice-btn';
    restartBtn.innerText = 'Начать странствие заново';
    restartBtn.onclick = function() {
        location.reload();
    };
    choicesBox.appendChild(restartBtn);
}

window.onload = renderScene;