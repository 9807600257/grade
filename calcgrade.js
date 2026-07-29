document.getElementById("calcGrade").addEventListener("click",function(event){
    event.preventDefault();
    let percentage=document.getElementById("marks").value;

//validate the input to ensure it's a valid number between 0 and 100
if(isNaN(percentage) || percentage < 0 || percentage > 100){
    alert("Invalid input ! please enter a valid percentage between 0 and 100.");
}else{
    let grade="";
    let description="";
    // Determine the grade and description based on the grade sheet
    if (percentage >=90){
        grade="A+";
        description="Outstanding";
    }else if(percentage>=80){
        grade="A";
        description="Excellent";
    }else if(percentage>=70){
        grade="B+";
        description="Very Good"
    }else if(percentage>=60){
        grade="B";
        description:"Good";
    }else if(percentage>=50){
        grade="C+";
        description="Saticfactoty"
    }else if(percentage>=40){
        grade="C";
        description="Acceptable";
    }else if(percentage>=30){
        grade="D+";
        description="Partially Acceptable";
    }else if(percentage>=20){
        grade="D";
        description="Insufficient";
    }else{
        grade="E";
        description="Very Insufficient";
    }
    alert("your grade is " + grade + " with " + description);
}
})