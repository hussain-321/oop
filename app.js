//  

class car{
    constructor(){
        document.write("hasan bawla hai")


    }


    drive(){

        document.write("car is drive")
    }

    stop(){

        document.write("ruk dy")
    }

}

class electriccar extends car{


}
 let tesla = new electriccar()
 tesla.drive()
 tesla.stop()