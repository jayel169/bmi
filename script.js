const weightInput = document.querySelector('.weight');
const heightInput = document.querySelector('.height');
const errorMessage= document.querySelector('.error');
const resultInfo= document.querySelector('.bmi-calculated-info');
const weightUnit = document.querySelector('#weight-unit');
const heightUnit = document.querySelector('#height-unit');
const calculateBtn = document.querySelector('#calculate-btn');
const resetBtn = document.querySelector('#reset-btn');
console.log(weightInput);
console.log(heightInput);
console.log(resultInfo);
console.log(errorMessage);


// calculate bmi
function calculateBMI(weight, height) {
    // BMI = weight (kg) / (height (m))^2
    const bmi = weight / (height * height);
    let category = '';
    if (bmi < 18.5) {
        category = 'underweight';
    } else if (bmi < 25) {
        category = 'normal';
    } else if (bmi < 30) {
        category = 'overweight';
    } else {
        category = 'obese';
    }
    resultInfo.innerHTML = `Your BMI is ${bmi.toFixed(2)}, which makes you ${category}`;
    resultInfo.style.color ="green";
    errorMessage.innerHTML = '';
}

function unitConvertor(weight, height, weightUnitValue, heightUnitValue) {
    let w = parseFloat(weight);
    let h = parseFloat(height);
    if (weightUnitValue === 'lbs') {
        w = w / 2.205;
    }
    if (heightUnitValue === 'cm') {
        h = h / 100;
    }
    return { weight: w, height: h };
}
// validate inputs
function validateInputs(){
    errorMessage.innerHTML= '';
    
    if(weightInput.value === '' || heightInput.value === ''){
        errorMessage.innerHTML= 'Please enter a valid weight and height';
        resultInfo.innerHTML= '';
        errorMessage.style.color='red';
        return false;
    }
    if(isNaN(weightInput.value) || isNaN(heightInput.value)){
        errorMessage.innerHTML= 'Please enter a valid weight and height';
        resultInfo.innerHTML= '';
        errorMessage.style.color='red';
        return false;
    }
    return true;
}
// reset inputs
function resetInputs(){
    weightInput.value= '';
    heightInput.value= '';
    errorMessage.innerHTML= '';
    resultInfo.innerHTML= '';
    weightUnit.value= 'kg';
    heightUnit.value= 'm';
}
// event listeners
calculateBtn.addEventListener('click', () => {
    const weight = weightInput.value;
    const height = heightInput.value;
    const wUnit = weightUnit.value;
    const hUnit = heightUnit.value;
    if (validateInputs(weight, height)) {
        const { weight: w, height: h } = unitConvertor(weight, height, wUnit, hUnit);
        calculateBMI(w, h);
    }
});

resetBtn.addEventListener('click', resetInputs);

// on load
resetInputs();

