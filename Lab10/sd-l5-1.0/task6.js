export function rubricExcellent(num) {
    let score = Number(num);
    if (score > 8) {
        return "Excellent";
    }else if (score  >= 5) {
        return "Pass";
    }else{
        return "Fail";
    }
}