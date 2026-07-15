document.addEventListener("DOMContentLoaded", () => {


const questions = [
"🥺❤️ شونج يروحي؟ شلون صحتج، زينة؟",
"🌚💋 راح أخليج تنصدمين، بس قبل كلشي جاوبي على هالأسئلة.",
"😭🤍 شنو أحلى يوم بحياتج؟",
"🥺🤍 شنو الشي اللي تتمنين يصير بهاللحظة؟",
"🤭🤍 شنو أول أمنية راح تتمنينها ببداية عامج الجديد؟",
"🥺🤍 تدرين شنو أكثر صفة أحبها بيج؟",
"🥹🤍 برأيج أكو أحد ينافسج بالجمال؟",
"😭🤍 برأيج شنو أحلى شي بضحكتج؟",
"🥺🤍 إذا أگدر أحقق لج أمنية وحدة، شنو تتمنين؟",
"😂🤍 يلا احچيلي نكتة حلوة مثلج."
];


let currentQuestion = 0;


// العناصر

const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");

const question = document.getElementById("question");
const answer = document.getElementById("answer");

const music = document.getElementById("music");

const startScreen = document.getElementById("startScreen");
const countdown = document.getElementById("countdown");
const countText = document.getElementById("countText");

const game = document.getElementById("game");
const finishScreen = document.getElementById("finishScreen");

const showSurprise = document.getElementById("showSurprise");
const surprise = document.getElementById("surprise");

const blow = document.getElementById("blow");

const message = document.getElementById("message");
const letter = document.getElementById("letter");


// حماية confetti

if(typeof confetti === "undefined"){
    window.confetti = function(){};
}


// السؤال الأول

question.innerHTML = questions[currentQuestion];



// زر البداية

startBtn.onclick = function(){


    music.play().catch(()=>{
        console.log("الصوت يحتاج تفاعل من المستخدم");
    });



    startScreen.style.display="none";


    countdown.style.display="block";


    let count = 3;


    countText.innerHTML=count;



    let timer=setInterval(()=>{


        count--;


        countText.innerHTML=count;



        if(count===0){


            clearInterval(timer);



            countdown.style.display="none";


            game.style.display="block";



            currentQuestion=0;


            question.innerHTML=questions[currentQuestion];


        }


    },1000);


};




// زر التالي

nextBtn.onclick=function(){



    if(answer.value.trim()===""){


        alert("جاوبي على السؤال أولاً ❤️");


        return;


    }



    currentQuestion++;


    answer.value="";



    if(currentQuestion < questions.length){


        question.innerHTML = questions[currentQuestion];


    }

    else{


        game.style.display="none";


        finishScreen.style.display="block";


    }


};





// عرض المفاجأة

showSurprise.onclick=function(){


    finishScreen.style.display="none";


    surprise.style.display="block";


};





// زر النفخ

blow.onclick=function(){



    document.querySelector(".flame1").style.display="none";

    document.querySelector(".flame2").style.display="none";



    confetti({

        particleCount:250,

        spread:180,

        origin:{
            y:0.6
        }

    });



    launchFireworks();

    megaFireworks();



    setTimeout(()=>{


        surprise.style.display="none";


        message.style.display="block";


        typeLetter();



    },3000);



};






// الرسالة النهائية

const finalMessage = `

إلى رفيق العمر ❤️

في يومِ ميلادكِ لا أبحثُ عن كلمات كثيرة،
بل عن كلماتٍ صادقة تليقُ بمكانتكِ في قلبي.

أدعو الله أن يرزقكِ الصحة والسعادة وراحة البال،
وأن يكتب الله لكِ في عامكِ الجديد
من الخير ما يفوق أمنياتكِ.

قد تمضي الأعوام وتتغير أشياء كثيرة،
لكن يبقى في القلب امتنانٌ خاص
لكل لحظة جمعتني بكِ.

أحب وجودكِ في حياتي
أكثر مما أستطيع وصفه بالكلمات.

كل عام وأنتِ بألف خير ❤️

عيد ميلاد سعيد
يا أغلى من دخل قلبي ❤️

`;






function typeLetter(){


    let index=0;


    letter.innerHTML="";


    let typing=setInterval(()=>{


        letter.innerHTML += finalMessage.charAt(index);


        index++;


        if(index>=finalMessage.length){


            clearInterval(typing);


            createHearts();

            createFlowers();

            floatingHearts();


        }


    },35);


}






function launchFireworks(){


    let end=Date.now()+4000;


    function frame(){


        confetti({

            particleCount:10,

            spread:80,

            origin:{
                x:0
            }

        });



        confetti({

            particleCount:10,

            spread:80,

            origin:{
                x:1
            }

        });



        if(Date.now()<end){

            requestAnimationFrame(frame);

        }


    }


    frame();


}






function createHearts(){


setInterval(()=>{


let heart=document.createElement("div");


heart.className="hearts";

heart.innerHTML="❤️";


heart.style.left=Math.random()*100+"vw";

heart.style.position="fixed";

heart.style.bottom="-20px";

heart.style.zIndex="9999";


document.body.appendChild(heart);



setTimeout(()=>{

heart.remove();

},6000);



},500);


}






function createFlowers(){


setInterval(()=>{


let flower=document.createElement("div");


flower.innerHTML="🌸";


flower.style.position="fixed";

flower.style.top="-50px";

flower.style.left=Math.random()*100+"vw";

flower.style.fontSize="30px";

flower.style.zIndex="9999";

flower.style.animation="fallFlower 8s linear";


document.body.appendChild(flower);



setTimeout(()=>{

flower.remove();

},8000);



},700);


}






function floatingHearts(){


setInterval(()=>{


let heart=document.createElement("div");


heart.innerHTML="💖";


heart.style.position="fixed";

heart.style.bottom="-40px";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize="30px";

heart.style.zIndex="9999";

heart.style.animation="heartUp 6s linear";


document.body.appendChild(heart);



setTimeout(()=>{

heart.remove();

},6000);



},700);


}






function megaFireworks(){


let end=Date.now()+5000;


function fire(){


confetti({

particleCount:25,

spread:360,

startVelocity:55,

origin:{
x:Math.random(),
y:Math.random()*0.5
}

});



if(Date.now()<end){

requestAnimationFrame(fire);

}


}


fire();


}



});