class Hero {
    constructor(name, age, type){
        this.name = name;
        this.age = age;
        this.type = type;
    }
    
     atacar(){
         let ataque = ""
    
     if (this.type === "mago") {
      ataque = "magia";
    } else if (this.type === "guerreiro"){
        ataque = "espada";  
    } else if (this.type === "monge"){
        ataque = "artes marciais";
    } else if (this.type === "ninja"){
        ataque = "shuriken";
    }

    console.log(`O ${this.type} atacou usando ${ataque}`)
  }
}   

//laços de repetição(exigido no projeto)
const herois = [
    new Hero("Arthur", 30, "guerreiro"),
    new Hero("Merlin", 70, "mago"),
    new Hero("Lee", 50, "monge"),
    new Hero("Rowan", 25, "ninja")
]

for (let i = 0; i < herois.length; i++) {
    herois[i].atacar();
} 



 