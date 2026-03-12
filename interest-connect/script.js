let users = [
  {name:"Alex", interests:["Gaming","Coding"]},
  {name:"Sam", interests:["Music","Art"]},
  {name:"Jamie", interests:["Sports","Gaming"]},
  {name:"Taylor", interests:["Movies","Music"]}
]

let myInterests = []

function addInterest(interest){

  myInterests.push(interest)

  let list = document.getElementById("interestList")

  let item = document.createElement("li")
  item.textContent = interest

  list.appendChild(item)

  findMatches()
}

function findMatches(){

  let matches = document.getElementById("matches")

  matches.innerHTML = ""

  users.forEach(user => {

    let shared = user.interests.filter(i => myInterests.includes(i))

    if(shared.length > 0){

      let item = document.createElement("p")
      item.textContent = user.name + " likes " + shared.join(", ")

      matches.appendChild(item)

    }

  })

}