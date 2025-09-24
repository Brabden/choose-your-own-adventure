const prompt = require('prompt-sync')()
const username = prompt('What is your name? ')
console.log(`Your name is ${username}`)
let money = 0
console.log(`You have ${money} dollars.`)
console.log(`Are you ready?`)
let answer
while (true) {
    answer = prompt(`Do you want to continue? (yes/no)`)
if (answer === null){ 
        console.log(`Game quit.`)
    }
    answer = answer.toLowerCase()
if (answer === "yes") { 
    console.log(`Let's Go!`)
    break
} else if (answer === "no")
    {console.log(`Come back later.`)
        return 
} else { 
    console.log(`Invalid response. Please answer with 'yes' or 'no'.`)
}}

//asks question to expecting yes or no response, toLowerCase converts any input to lower case to confirm, if yes then loop breaks and moves on to the next action, if no then exit, if any other answer it reprompts and loop resets.
 
console.log("You decide to go for a walk, the usual path you take is blocked and you can only detour to a new path you've never taken before.")
console.log("After taking the new detour you come across a man seemingly injured on the ground.")

 //start of second choice
let secondAnswer
secondAnswer = prompt(`Do you help him? (yes/no)`)
 if (secondAnswer === "yes"){
    money = money+100
    console.log(`He thanks you and hands you what we had, you now have ${money} dollars.`)
} else {
    console.log(`You brush him aside and continue on your way.`)
}

console.log(`You come across a three-way split`)

//start of third choice
let thirdAnswer
thirdAnswer = prompt(`Which way do you choose? (1/2/3)`)
 if (thirdAnswer === "1"){
    money = money+10
    console.log(`You find a gift card dangling on the trees, you now have ${money} dollars.`)
} else if (thirdAnswer === "2"){
    money = money+30
    console.log(`You walk across an event where they're giving out free merch for spinning a wheel, you spin the wheel and win a nice pair of trackpants, you now have ${money} dollars`)
} else {
    money = money+200
    console.log(`Today must be your lucky day! You find a limited trading card in pristine condition on the ground, someone must've dropped it. You now have ${money} dollars.`)
} 

console.log(`All the paths end up leading to the same mall. You go inside and see those nice pair of sneakers you've been eyeing on sale for $100 off, now only for $10.`)
//start of fourth choice
let fourthAnswer
fourthAnswer = prompt(`Do you buy them? (yes/no)`)
 if (fourthAnswer === "yes"){
    money = money-10
    console.log(`What a super deal, it'll be a shame to pass up on something so rare! You now have ${money} dollars.`)
} else {
    console.log(`Maybe they'll be on a bigger sale next time... You continue on.`)
}
console.log(`You've been walking for a while already, you're starting to feel a bit hungry. You head to the foodcourt and see that a new chinese stall opened up.`)
//start of fifth choice, if user answers no or has less than 10 dollars story ends
let fifthAnswer
fifthAnswer = prompt(`Stomach gurgling you really feel like you should have a meal. Proceed? (yes/no)`)
 if (fifthAnswer === "yes" && money >= 10){
    money = money - 10
    console.log(`You enjoy one of the best meals you've ever had, in a food court of all places! You now have ${money} dollars.`)
} else if (fifthAnswer === "no") {
    console.log(`Welp nothing left to do here, time to head back.`)
    console.log(`Game over...`)
    return
} else {(fifthAnswer === "yes" && money < 10)
    console.log(`Unfortunately you don't have enough money so you don't have the energy to continue, I guess it's back home for today you brokie.`)
    console.log(`Game over...`)
    return
} 
console.log(`You feel energized again.`)
console.log(`You head out of the mall and see a crowd of people, you decide to go check it out.`)
console.log(`Turns out it's a barbeque festival and there's a mechanical horse in the middle, if you stay on long enough you get a cash prize!`)
let sixthAnswer
sixthAnswer = prompt(`Participate? (yes/no)`)
    if (fifthAnswer === "yes"){
        money = money + 200
        console.log(`You managed to stay on for almost a minute, who would've thought! The host hands you $200, you now have ${money} dollars.`)
    } else {
        console.log(`A bit too out of your comfort zone, you carry on.`)
    }
console.log(`After walking through most of the stalls a wave of tiredness hits you. I guess it's time to head home...`)
console.log(`Here's how you did`)
if (money >= 100){
    console.log(`You had a pretty good day today, you made ${money} dollars.`)
} else (
    console.log(`Today was kind of a bummer, you only made ${money} dollars.`)
)