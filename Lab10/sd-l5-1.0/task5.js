export function rubricPassFail(num) {
    let score = Number(num);
    if (score  >= 5) {
        return "Pass";
    }else{
        return "Fail";
    }
}

//console.log(rubricPassFail(5));