function openInfo(type){

    document.getElementById('overlay').style.display='block';
    document.getElementById('popup').style.display = 'block';

let title = "";
let text = "";

if(type === "mat"){
title = "Материнская плата";
text = "Нервная система передает сигналы между мозгом и всеми органами. В компьютере аналогичную роль выполняет материнская плата.";
}

if(type === "cor"){
title = "Корпус компьютера";
text = "Скелет и мышцы поддерживают форму тела и защищают внутренние органы. Подобно этому корпус компьютера удерживает и защищает его компоненты.";
}

if(type === "oper"){
title = "Оперативная память (RAM)";
text = "Рабочая память человека хранит информацию, которая используется прямо сейчас. Так же оперативная память компьютера временно хранит данные для быстрого доступа.";
}

if(type === "sis"){
title = "Система охлаждения";
text = "Организм регулирует температуру через потоотделение и кровообращение. В компьютере охлаждение выполняют вентиляторы и радиаторы.";
}

if(type === "block"){
title = "Блок питания";
text = "Пищеварительная система преобразует пищу в энергию. Аналогично блок питания обеспечивает энергией все компоненты компьютера.";
}

if(type === "ystr"){
title = "Устройства ввода";
text = "Органы чувств позволяют человеку получать информацию из окружающего мира. В компьютере эту роль выполняют клавиатура, мышь, камера и микрофон.";
}

if(type === "ssd"){
title = "Накопитель (SSD)";
text = "Долговременная память человека хранит знания и опыт. В компьютере эту функцию выполняют накопители SSD или жесткие диски.";
}

if(type === "gpu"){
title = "Видеокарта (GPU)";
text = "Зрительная кора мозга обрабатывает изображения, поступающие от глаз. Подобно этому видеокарта отвечает за обработку графики.";
}

if(type === "cpu"){
title = "Процессор (CPU)";
text = "Процессор — главный вычислительный центр компьютера. Его аналог в организме человека — мозг, который принимает решения и управляет действиями.";
}

document.getElementById("popup-title").innerText = title;
document.getElementById("popup-text").innerText = text;
}

function closeInfo(){
document.getElementById("popup").style.display = "none";
document.getElementById('overlay').style.display='none';
}

document.addEventListener('DOMContentLoaded', function() {
    const overlay = document.getElementById('overlay');

    overlay.addEventListener('click', closeInfo);
    
    const popup = document.getElementById('popup');
    
    popup.addEventListener('click', function(event) {
        event.stopPropagation();
    });
});