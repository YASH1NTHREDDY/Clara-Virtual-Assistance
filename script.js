let btn=document.querySelector("#btn")
let content=document.querySelector("#content")
let voice=document.querySelector("#voice")

function speak(text){
    let text_speak=new SpeechSynthesisUtterance(text)
    text_speak.rate=1
    text_speak.pitch=1
    text_speak.volume=1
    text_speak.lang="en-GB"
    window.speechSynthesis.speak(text_speak)
}

function wishMe(){
    let day=new Date()
    let hours=day.getHours()
    if(hours>=0 && hours<12){
        speak("Good Morning")
    }
    else if(hours>=12 && hours <16){
        speak("Good Afternoon")
    }else{
        speak("Good Evening")
    }
}
//window.addEventListener('load',()=>{
//    wishMe()
//})
let speechRecognition= window.SpeechRecognition || window.webkitSpeechRecognition
let recognition =new speechRecognition()
recognition.onresult=(event)=>{
    let currentIndex=event.resultIndex
    let transcript=event.results[currentIndex][0].transcript
    content.innerText=transcript
   takeCommand(transcript.toLowerCase())
}

btn.addEventListener("click",()=>{
    recognition.start()
    btn.style.display="none"
    voice.style.display="block"
})
function takeCommand(message){
    btn.style.display="flex"
    voice.style.display="none"
    if(message.includes("hello")|| message.includes("hey") || message.includes("hi") ){
        speak("Hello,How Can I Help You?")
    }
    else if(message.includes("who are you") || message.includes("tell me about you")){
        speak("I am CLARA A Virtual Assistance,Created By Yashwanth Reddy")
    }
    else if(message.includes("ok clara open youtube") || message.includes("open youtube") ||  message.includes("open yt") ||  message.includes("youtube")){
        speak("opening Youtube")
        window.open("https://www.youtube.com/")
    }
    else if(message.includes("ok clara open google") || message.includes("open google") ||  message.includes("open google") ||  message.includes("google")){
        speak("opening google")
        window.open("https://www.google.com/")
    }
     else if(message.includes("ok clara open facebook") || message.includes("open facebook") ||  message.includes("open facebook") ||  message.includes("facebook")){
        speak("opening facebook")
        window.open("https://www.facebook.com/")
    }
    else if(message.includes("ok clara open instagram") || message.includes("open instagram") ||  message.includes("open instagram") ||  message.includes("instagram")){
        speak("opening instagram")
        window.open("https://www.instagram.com/")
    }
    else if(message.includes("ok clara open nptel") || message.includes("open nptel") ||  message.includes("open nptel") ||  message.includes("nptel")){
        speak("opening nptel")
        window.open("https://nptel.ac.in/")
    }
     else if(message.includes("ok clara open studentportal") || message.includes("open studentportal") ||  message.includes("open studentportal") ||  message.includes("studentportal")){
        speak("opening studentportal")
        window.open("https://sp.srmist.edu.in/")
    }
     else if(message.includes("ok clara open googledocs") || message.includes("open googledocs") ||  message.includes("open googledocs") ||  message.includes("googledocs")){
        speak("opening googledocs")
        window.open("https://docs.google.com/")
    }
     else if(message.includes("ok clara open googleclassroom") || message.includes("open gcr") ||  message.includes("open googleclassroom") ||  message.includes("googleclassroom")){
        speak("opening google class room")
        window.open("https://classroom.google.com/")
    }
     else if(message.includes("ok clara open campus web") || message.includes("open campus web") ||  message.includes("open campus web") ||  message.includes("campus web")){
        speak("opening campus web")
        window.open("https://campusweb.vercel.app/")
    }
     else if(message.includes("ok clara open linkedin") || message.includes("open linkedin") ||  message.includes("open linkedin") ||  message.includes("linkedin")){
        speak("opening linkedin")
        window.open("https://www.linkedin.com/")
    }
     else if(message.includes("ok clara open github") || message.includes("open github") ||  message.includes("open github") ||  message.includes("github")){
        speak("opening github")
        window.open("https://github.com/")
    }
     else if(message.includes("ok clara open perplexity") || message.includes("open perplexity") ||  message.includes("open perplexity") ||  message.includes("perplexity")){
        speak("opening perplexity")
        window.open("https://www.perplexity.ai/")
    }
      else if(message.includes("ok clara open chatgpt") || message.includes("open chatgpt") ||  message.includes("open chatgpt") ||  message.includes("chatgpt")){
        speak("opening chatgpt")
        window.open("https://chatgpt.com/")
    }
     else if(message.includes("ok clara open gemini") || message.includes("open gemini") ||  message.includes("open gemini") ||  message.includes("gemini")){
        speak("opening gemini")
        window.open("https://gemini.google.com/app")
    }
     else if(message.includes("ok clara open deepseek") || message.includes("open deepseek") ||  message.includes("open deepseek") ||  message.includes("deepseek")){
        speak("opening deepseek")
        window.open("https://www.deepseek.com/")
    }
     else if(message.includes("ok clara open canva") || message.includes("open canva") ||  message.includes("open canva") ||  message.includes("canva")){
        speak("opening canva")
        window.open("https://www.canva.com/ai")
     }
     else if(message.includes("open whatsapp")){
        speak("opening whatsapp..")
        window.open("whatsapp://")
      }
     else if(message.includes("open calculator")){
        speak("opening calculator..")
        window.open("calculator://")
    }
     else if(message.includes("open spotify")){
        speak("opening spotify..")
        window.open("spotify://")
    }
     else if(message.includes("time")){
        let time=new Date().toLocaleString(undefined,{hour:"numeric",minute:"numeric"})
        speak(time)
    }
     else if(message.includes("date")){
        let date=new Date().toLocaleString(undefined,{hour:"numeric",minute:"numeric"})
        speak(date)
    }
    else{
        let finalText="this is what i found on internet regarding" + message.replace("clara","") || message.replace("clara","")
        speak(finalText)
        window.open(`https://www.google.com/search?q=${message.replace("clara","")}`,"_blank")
    }
}