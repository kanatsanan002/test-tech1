//คำสารภาพไม่ได้ใช่chatgptช่วยเขียนนะคะแต่ใช้github copilot ช่วยเขียนที่อยู่ในvscode
//แค่search google 
//แต่อยากมีประสบการณ์การทำงานจริงๆ เป็นเด็กฝึกงานก็ได้ค่ะ ไม่รับเงินเดือนก็ได้ค่ะ ขอแค่มีประสบการณ์การทำงานจริงๆ 

function fillFractions() {
   
}

function checkAnswer() {
    
    let ratios = [1, 0.07, 1.07, 0.03, 1.04];
    let inputs = [
        document.getElementById('num1'),
        document.getElementById('num2'),
        document.getElementById('num3'),
        document.getElementById('num4'),
        document.getElementById('num5')
    ];

    
    let filledIndex = -1;
    let mainValue = 0;
    for (let i = 0; i < 5; i++) {
        if (inputs[i].value.trim() !== "") {
            if (filledIndex !== -1) {
                document.getElementById('sumResult').innerText = 'กรุณากรอกข้อมูลเพียงช่องเดียว';
                return;
            }
            filledIndex = i;
            mainValue = parseFraction(inputs[i].value);
        }
    }

    if (filledIndex === -1) {
        document.getElementById('sumResult').innerText = 'กรุณากรอกข้อมูล 1 ช่อง';
        return;
    }

    
    for (let i = 0; i < 5; i++) {
        if (i === filledIndex) continue;
       
        let result = mainValue * (ratios[i] / ratios[filledIndex]);
        inputs[i].value = result ? result.toFixed(4) : '';
    }
    document.getElementById('sumResult').innerText = '';
}


function parseFraction(str) {
    if (!str) return 0;
    str = str.trim();
    if (str.includes('/')) {
        const [numerator, denominator] = str.split('/').map(Number);
        if (!isNaN(numerator) && !isNaN(denominator) && denominator !== 0) {
            return numerator / denominator;
        }
        return 0;
    }
    return parseFloat(str) || 0;
}

function resetFields() {
    for (let i = 1; i <= 5; i++) {
        document.getElementById('num' + i).value = '';
    }
    document.getElementById('sumResult').innerText = '';
}