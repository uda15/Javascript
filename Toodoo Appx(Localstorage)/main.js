let form = document.getElementById('form')
form.addEventListener('submit',addData)
let arr=[];

function addData(e){
    e.preventDefault();
    let task = document.getElementById('task').value
    let priority = document.getElementById('priority').value
    let studentobj = {
        task,
        priority
    }

    arr.push(studentobj)
    DisplayTask(arr)
    document.getElementById('task').value = ""
    document.getElementById('priority').value = ""

}

function DisplayTask (arr)
{
    arr.forEach ((e ,index)=> {
        
        let row=document.createElement('tr')
        let col1=document.createElement('td')
        let col2=document.createElement('td')

        col1.innerText=task
        col2.innerText=priority

        console.log(col1)
    });
}
