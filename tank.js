function iphone(low,normal,high){
    let phone = document.getElementById("container-alerts").innerHTML= `
         <div class="iphone">
                                            <div class="botton mute"></div>
                                            <div class="botton vol-up"></div>
                                            <div class="botton vol-down"></div>
                                            <div class="botton power"></div>

                                            <div class="screen">
                                            <div class="status">
                                                <div class="time">9:41</div>
                                                <div class="icons">
                                                <div class="dot"></div>
                                                <div class="dot"></div>
                                                <div class="dot"></div>
                                                <div class="battery">
                                                    <div class="level"></div>
                                                </div>
                                                </div>
                                            </div>

                                            <div class="notch">
                                                <div class="speaker"></div>
                                                <div class="camera"></div>
                                            </div>

                                            <div class="content">
                                                ${low}
                                                    <hr>
                                                 ${normal}
                                                    <hr>
                                                 ${high}
                                                    <hr>

                                            </div>

                                            <div class="home-indicator"></div>
                                            </div>
                                        </div>
    `
}

// ===============================================================================================//

function fillTank(){
    document.getElementById("fill").addEventListener("click",()=>{
       
    

       let i=0
        
       let fill = setInterval(()=>{
        if(i>99){
         
            clearInterval(fill)
            return;
        }
        else if(i>=50 && i<90){
            iphone(`<h1 id="low">⚠️ Alert: Low Water Level</h1>`, `<h1 style="background-color : lightgreen; border-radius : 30px" id="normal">🟢 Status: Normal</h1>`, ` <h1 id="full">🔴 Warning: Full Tank</h1>` )
        }else if(i>=90){
           iphone(`<h1 id="low">⚠️ Alert: Low Water Level</h1>`, `<h1 id="normal">🟢 Status: Normal</h1>`,  `<h1 style="background-color : rgb(228, 132, 132); border-radius : 30px; color : white " id="full">🔴 Warning: Full Tank</h1>`)
        }else{
            iphone(`<h1 style="background-color : lightyellow; border-radius : 30px; color : rgb(164, 164, 35)" id="low">⚠️ Alert: Low Water Level</h1>`, `<h1 id="normal">🟢 Status: Normal</h1>`, `<h1 id="full">🔴 Warning: Full Tank</h1>` )
        }
       

        document.getElementById("tank").innerHTML=`<div id="water" style="height : ${i}%; width :${70+i}%; background-color : rgba(95, 208, 245, 1);  border-radius: 20%;">
                     <h1 id="percent">${i}%</h1>
        </div>`
         
         i+=1
       },100)
       

      

    


})
}

fillTank()

// ===============================================================================================================================//

function drainTank(){
     document.getElementById("drain").addEventListener("click",()=>{
       
    

       let i=99
        
       let fill = setInterval(()=>{
        if(i==0){
         
            clearInterval(fill)
            return;
        }
        else if(i>=50 && i<90){
            iphone(`<h1 id="low">⚠️ Alert: Low Water Level</h1>`, `<h1 style="background-color : lightgreen; border-radius : 30px" id="normal">🟢 Status: Normal</h1>`, ` <h1 id="full">🔴 Warning: Full Tank</h1>` )
        }else if(i>=90){
               iphone(`<h1 id="low">⚠️ Alert: Low Water Level</h1>`, `<h1 id="normal">🟢 Status: Normal</h1>`,  `<h1 style="background-color : rgb(228, 132, 132); border-radius : 30px; color : white " id="full">🔴 Warning: Full Tank</h1>`)
        }else{
                        iphone(`<h1 style="background-color : lightyellow; border-radius : 30px; color : rgb(164, 164, 35)" id="low">⚠️ Alert: Low Water Level</h1>`, `<h1 id="normal">🟢 Status: Normal</h1>`, `<h1 id="full">🔴 Warning: Full Tank</h1>` )
        }
       

        document.getElementById("tank").innerHTML=`<div id="water" style="height : ${i}%; width :${70+i}%; background-color : rgba(95, 208, 245, 1);  border-radius: 20%;">
                    <h1 id="percent">${i}%</h1>
        </div>`
         
         i-=1
       },100)
       

      

    


})
}

drainTank()