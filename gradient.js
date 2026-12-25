        let btn1 = document.getElementById("mybutton");
         let btn2 = document.getElementById("mybutton2");
            let rgb1 = "#000";
           let rgb2 = "#fff";
            const hexValues = () => {
                 let myhexValues = "0123456789abcdef" ;
                    let colors ="#";

                    for(let i = 0; i < 6; i++) {
                        let randomIndex =  Math.floor(Math.random() * 16);
                        colors = colors + myhexValues[randomIndex];            
                    }
                    return colors;

                    

            }
        // first button
            const handlebutton1 = () => {
                rgb1 = hexValues();
              console.log(rgb1);
               btn1.innerText = rgb1;

                document.body.style.backgroundImage = `linear-gradient(to right, ${rgb1},${rgb2})`;
              copyDiv.innerHTML = `background-Image: linear-gradient(to right , ${rgb1},${rgb2})`;

              
            }
                  // second button 
              const handlebutton2 = () => {
                rgb2 = hexValues();
              console.log(rgb2);

                btn2.innerText =rgb2;

              document.body.style.backgroundImage = `linear-gradient(to right,${rgb1}, ${rgb2} )`;
              copyDiv.innerHTML = `background-Image: linear-gradient(to right ,${rgb1}, ${rgb2})`;
              
               
                  
            };

         btn1.addEventListener("click", handlebutton1);
         btn2.addEventListener("click", handlebutton2);
         let copyDiv = document.querySelector(".copyCode");