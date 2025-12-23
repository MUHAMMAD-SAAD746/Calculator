var result = document.getElementById("result")

function num(n){
    if(result.value == 0){
        result.setAttribute("value","")
    }
    result.value += n
}

function equal(){
    var res = eval(result.value)
    result.value = res
}

function clearbtn(){
    result.value = ""
}

function backspace() {
    result.value = result.value.toString().slice(0,-1)
}

function squareRes(){
    result.value = result.value*result.value
}

function cubeRes(){
    result.value = result.value*result.value*result.value
}

function sqrtres(){
    result.value=Math.sqrt(result.value)
}

function cbrtres(){
    result.value=Math.cbrt(result.value)
}

function piValue(){
    result.value += 3.414
}

function point(){
    result.value += "."
}