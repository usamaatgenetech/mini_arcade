const boxs =document.querySelectorAll('.boxs')
const titleHeader =document.querySelector('#titleHeader')
const Xplayer =document.querySelector('#X-player')
const Oplayer =document.querySelector('#O-player')
const restartBtn =document.querySelector('#restartBtn')



// Initialize valiable for the game
let player = 'X'
let isPauseGame = false
let isGameStart = false

// Array of win conditions
const inputboxs = ['', '','',
                   '','','',
                   '','','']


// Array of win conditions
const winconditions = [
    [0,1,2] ,[3,4,5],[6,7,8],// row
    [0,3,6],[1,4,7],[2,5,8],//column
    [0,4,8],[2,4,6]//diagonal
]

//Add click event listeners to each boxs
boxs.forEach((boxs, index) => {
    boxs.addEventListener('click', () => tapboxs(boxs , index))
})

function tapboxs(boxs , index){
    //Ensure cell is empty and game isnt pause
    if (boxs.textContent == '' && 
        !isPauseGame)
        {
            isGameStart = true
            updateboxs(boxs , index)
        // Do a random pich if there are no result
        if (!checkwinner()){
            changePlayer()
            randomPick()
        }
           
        }
}

function updateboxs(boxs , index){
    boxs.textContent = player
    inputboxs[index] = player
    boxs.style.color = (player == 'X') ? '#1892ea' : '#a737ff'

}

function changePlayer(){
    player = (player == 'X') ? 'O' : 'X'
}

function randomPick(){
    //pause the game to allow computer to pic
    isPauseGame = true

    setTimeout(() => {
        let randomIndex
        do{
             //pic the random index
         randomIndex = Math.floor(Math.random() * inputboxs.length)
        }
        while(
            inputboxs[randomIndex] != '' 
        )
        
        // //update the boxs with computer move
        updateboxs(boxs[randomIndex], randomIndex,player)

        if(!checkwinner()){
            changePlayer()
            // swith back to human player
            isPauseGame = false
            return
        }
        player = (player == 'X') ? 'O' : 'X'
    }, 1000) // delay computer move by 1 second

}
   

function checkwinner(){
    for(const [a,b,c] of winconditions){
        // check each winning condition
        if(inputboxs[a] == player &&
            inputboxs[b] == player &&
            inputboxs[c] == player
        ){
            declarewinner([a,b,c])
            return true
        }
    }

    // check for a deaw if all boxs are filled
    if(inputboxs.every(boxs => boxs != '')){
        declareDraw()
        return true
    }
}

function declarewinner(winningIndices){
    titleHeader.textContent = `${player} Win`
    isPauseGame = true

    // Highlight winning boxs
    winningIndices.forEach((index)=>
       boxs[index].style.background = '#2a2343'
    )
    
    restartBtn.style.visibility = 'visible'
}

function declareDraw(){
    titleHeader.textContent = 'Draw!'
    isPauseGame = true
    restartBtn.style.visibility = 'visible'
}
function ChoosePlayer(selectedPlayer){
    // Ensure the game hasnot started
    if (!isGameStart){
        player = selectedPlayer
        if(player == 'X'){
            //hightlight X display
            Xplayer.classList.add('player-active')
            Oplayer.classList.remove('player-active')
        }
        else{
              Xplayer.classList.remove('player-active')
            Oplayer.classList.add('player-active')
        }
    }
}


restartBtn.addEventListener('click', () =>{
    restartBtn.style.visibility = 'hidden'
    inputboxs.fill('')
    boxs.forEach(boxs => {
        boxs.textContent = ''
        boxs.style.background = ''
    })
    isPauseGame = false
    isGameStart = false
    titleHeader.textContent = 'choose'
})