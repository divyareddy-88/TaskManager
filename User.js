export default class User{

    constructor(name){

        this.name=name;

    }

    welcome(){

        console.log(

            `Welcome ${this.name}`

        );

    }

}